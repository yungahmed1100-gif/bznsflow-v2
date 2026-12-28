// Authenticated owner dashboard API: /api/layla-meta?surface=dashboard
// The tenant is always the signed-in account's saved draft. Request bodies never
// name an account, integration or tenant; ids they carry are re-checked in Convex.
import { convexConfigured, reviewStore } from '../convex.js';
import { blueAccount, blueAuthStore } from '../blue-auth.js';
import { ensureCsrfToken, verifyCsrf } from '../cookies.js';
import { isSameSite } from '../guard.js';
import { readBody, send, sendPilotError } from '../http.js';
import { PilotError } from './config.js';
import { broadcastMessagingEnabled } from '../green-config.js';
import { credentialContext, openToken } from './customer-meta.js';
import { dashboardStore } from './dashboard-store.js';
import {
  fetchApprovedTemplates,
  ensureFollowupTemplate,
  fetchFundingSource,
  fetchMessagingAllowance,
  fetchTemplateSample,
  storeTemplateSample,
} from './templates.js';
import { validTimezone, zonedLocalToUtc } from './timezone.js';
import { normalizePhone } from '../../../src/lib/dashboard/phone.js';
import { dashboardPreviewResponse } from '../hasib/preview.js';
import { isHasibFounder } from '../hasib/founder.js';
import { rasilOpen } from '../rasil-api.js';

const SITE_ORIGIN = env => env.PUBLIC_SITE_ORIGIN || 'https://www.bznsflowai.com';
const GRAPH = { app: '1388038082832745', version: 'v25.0' };
const READ_ACTIONS = new Set([
  'conversations',
  'handoffs',
  'thread',
  'contacts',
  'templates',
  'campaigns',
  'campaign_detail',
  'export_chat',
  'export_contacts',
  'export_account',
]);
// Sending is behind the broadcast switch. Syncing approved templates only reads them from Meta, so an owner
// can prepare templates before sending is switched on (Ahmed, 2026-10-09).
// Preview sends nothing, so a broadcast can be built and checked before sending is switched on.
const BROADCAST_ACTIONS = new Set(['campaign_create', 'campaign_cancel', 'campaign_resend']);
// Per-recipient values ride on preview and create; Convex's dashboard route accepts up to 256 KiB.
const LIMITS = { import_contacts: 60000, campaign_preview: 240000, campaign_create: 240000 };
const DEFAULT_BODY_LIMIT = 6000;
const DELETE_PASSES = 20;
const id = value => (typeof value === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(value) ? value : undefined);
const uuid = value => (typeof value === 'string' && /^[a-f0-9-]{36}$/.test(value) ? value : undefined);
const optionalString = (value, n) => (typeof value === 'string' && value.length <= n ? value : undefined);

export const dashboardAvailable = (env = process.env) =>
  convexConfigured(env) && env.BLUE_DASHBOARD_ENABLED !== 'false';
export const broadcastAvailable = (env = process.env) => dashboardAvailable(env) && broadcastMessagingEnabled(env);

/** Each recipient's own variable values, typed or imported in the broadcast wizard. */
function recipientValues(list) {
  if (list === undefined) return undefined;
  if (!Array.isArray(list) || list.length > 100) throw new PilotError('invalid_recipients');
  return list
    .map(r => ({
      contactId: id(r?.contactId) || '',
      values: (Array.isArray(r?.values) ? r.values : [])
        .slice(0, 20)
        .filter(v => typeof v?.key === 'string' && typeof v?.text === 'string')
        .map(v => ({ key: v.key.slice(0, 70), text: v.text.slice(0, 1024) })),
    }))
    .filter(r => r.contactId);
}

export function importRows(rows) {
  if (!Array.isArray(rows) || !rows.length || rows.length > 100) throw new PilotError('invalid_import');
  return rows.map(row => {
    const normalized = normalizePhone(`+${String(row?.waId || '')}`, row?.countryIso);
    if (normalized.error) throw new PilotError('invalid_phone');
    const fields = Array.isArray(row.fields)
      ? row.fields
          .slice(0, 20)
          .filter(f => typeof f?.key === 'string' && typeof f?.value === 'string' && f.value.trim())
          .map(f => ({ key: f.key.slice(0, 40), value: f.value.slice(0, 120) }))
      : undefined;
    return {
      waId: normalized.waId,
      countryIso: normalized.countryIso,
      ...(optionalString(row.name, 80)?.trim() ? { name: row.name.trim() } : {}),
      ...(fields?.length ? { fields } : {}),
    };
  });
}

export function createDashboardApi({
  env = process.env,
  fetcher = fetch,
  now = Date.now,
  accounts = blueAuthStore({ env, fetcher }),
  store = dashboardStore({ env, fetcher }),
  reviews = reviewStore({ env, fetcher }),
  templates = fetchApprovedTemplates,
  allowance = fetchMessagingAllowance,
  templateSample = fetchTemplateSample,
  fundingSource = fetchFundingSource,
  followup = ensureFollowupTemplate,
} = {}) {
  async function graphContext(sessionHash) {
    const row = await reviews('get', { sessionHash });
    if (!row?.integration || !['connected', 'paused'].includes(row.status))
      throw new PilotError('connection_not_ready', 409);
    const token = openToken(row.integration.credential, credentialContext(sessionHash, row.integration), env);
    return { integration: row.integration, token, c: { ...GRAPH, secret: env.LAYLA_META_APP_SECRET } };
  }
  /**
   * true when Meta shows a payment method, false when it shows none, null when Meta answered with an
   * error (it won't tell this connection). A timeout or network failure still throws, so the owner retries.
   * @returns {Promise<boolean|null>}
   */
  async function fundingSourceOrUnknown(sessionHash) {
    const { integration, token, c } = await graphContext(sessionHash);
    try {
      return !!(await fundingSource({ c, integration, token, fetcher }));
    } catch (e) {
      if (!Number.isSafeInteger(e?.providerCode)) throw e;
      // Meta's numeric code only; never its message, the token or account ids.
      console.warn(`[billing-check] Meta refused primary_funding_id: code ${e.providerCode}`);
      return null;
    }
  }
  return async (req, res) => {
    try {
      if (!isSameSite(req, env, { write: req.method !== 'GET' })) throw new PilotError('origin', 403);
      if (!['GET', 'POST'].includes(req.method)) throw new PilotError('method', 405);
      if (!dashboardAvailable(env)) throw new PilotError('dashboard_unavailable', 503);
      const account = await blueAccount(req, accounts);
      if (!account) throw new PilotError('sign_in_required', 401);
      const sessionHash = account.workspaceDraftHash || account.draftHash;
      const previewIndustry =
        new URL(req.url, SITE_ORIGIN(env)).searchParams.get('previewIndustry') ||
        (req.method === 'POST' ? readBody(req)?.previewIndustry : null);
      if (previewIndustry) {
        if (!isHasibFounder(account)) throw new PilotError('preview_forbidden', 403);
        if (req.method !== 'GET' && !verifyCsrf(req)) throw new PilotError('csrf', 403);
        const action = req.method === 'GET' ? 'overview' : readBody(req)?.action;
        return send(
          res,
          200,
          { ok: true, ...dashboardPreviewResponse(previewIndustry, action), csrfToken: ensureCsrfToken(req, res) },
          { vary: 'Cookie' },
        );
      }
      if (!sessionHash) throw new PilotError('setup_required', 409);
      const csrfToken = ensureCsrfToken(req, res);
      const reply = value => send(res, 200, { ok: true, ...value, csrfToken }, { vary: 'Cookie' });

      if (req.method === 'GET') {
        const overview = await store('overview', { sessionHash, actorAccountId: account.id });
        // Template sync needs only the Vercel gate, so an approved template can be confirmed
        // before the durable Convex gate allows any campaign to be created.
        return reply({
          ...overview,
          account: { email: account.email },
          founderPreview: isHasibFounder(account),
          dashboardAvailable: true,
          rasilEnabled: rasilOpen(env, account.email),
          broadcastApiEnabled: broadcastAvailable(env),
          broadcastEnabled: !!overview.integration && broadcastAvailable(env) && overview.messaging.broadcastAvailable,
        });
      }
      if (!verifyCsrf(req)) throw new PilotError('csrf', 403);
      const body = readBody(req);
      const action = typeof body.action === 'string' ? body.action : '';
      if (JSON.stringify(body).length > (LIMITS[action] || DEFAULT_BODY_LIMIT))
        throw new PilotError('body_too_large', 413);
      if (BROADCAST_ACTIONS.has(action) && !broadcastAvailable(env)) throw new PilotError('broadcast_unavailable', 503);

      if (READ_ACTIONS.has(action)) {
        const args = {
          sessionHash,
          actorAccountId: account.id,
          channel: ['whatsapp', 'instagram'].includes(body.channel) ? body.channel : undefined,
          cursor: optionalString(body.cursor, 100),
          search: optionalString(body.search, 80),
          status: optionalString(body.status, 20),
          conversationId: id(body.conversationId),
          campaignId: id(body.campaignId),
          before: Number.isSafeInteger(body.before) ? body.before : undefined,
          limit: Number.isSafeInteger(body.limit) ? body.limit : undefined,
        };
        return reply(await store(action, Object.fromEntries(Object.entries(args).filter(([, v]) => v !== undefined))));
      }
      if (['resolve_handoff', 'takeover_handoff', 'return_handoff'].includes(action)) {
        if (!id(body.conversationId) || !Number.isSafeInteger(body.expectedVersion) || body.expectedVersion < 0)
          throw new PilotError('invalid_action');
        return reply(
          await store(action, {
            sessionHash,
            actorAccountId: account.id,
            conversationId: body.conversationId,
            expectedVersion: body.expectedVersion,
          }),
        );
      }
      if (action === 'set_timezone') {
        if (!validTimezone(body.timezone)) throw new PilotError('invalid_timezone');
        return reply(await store('set_timezone', { sessionHash, actorAccountId: account.id, timezone: body.timezone }));
      }
      if (action === 'contact_update') {
        const patch = body.patch && typeof body.patch === 'object' ? body.patch : {};
        return reply(
          await store('contact_update', {
            sessionHash,
            actorAccountId: account.id,
            contactId: id(body.contactId) || '',
            patch: {
              ...(typeof patch.ownerName === 'string' ? { ownerName: patch.ownerName.slice(0, 80) } : {}),
              ...(Array.isArray(patch.fields)
                ? {
                    fields: patch.fields.slice(0, 20).map(f => ({
                      key: String(f?.key || '').slice(0, 40),
                      value: typeof f?.value === 'string' ? f.value.slice(0, 120) : null,
                    })),
                  }
                : {}),
              ...(patch.qualificationOverride === null || typeof patch.qualificationOverride === 'string'
                ? { qualificationOverride: patch.qualificationOverride }
                : {}),
            },
          }),
        );
      }
      if (action === 'contact_delete') {
        // A very long chat is deleted in several passes; the contact itself goes with the last one.
        for (let pass = 0; pass < DELETE_PASSES; pass++) {
          const result = await store('contact_delete', {
            sessionHash,
            actorAccountId: account.id,
            contactId: id(body.contactId) || '',
            confirm: body.confirm === true,
          });
          if (result.deleted !== false) return reply(result);
        }
        throw new PilotError('delete_incomplete', 503);
      }
      if (action === 'import_contacts') {
        const consent =
          body.consent && typeof body.consent === 'object'
            ? {
                source: String(body.consent.source || '').slice(0, 120),
                date: String(body.consent.date || '').slice(0, 10),
                purpose: String(body.consent.purpose || '').slice(0, 200),
                attested: body.consent.attested === true,
              }
            : undefined;
        return reply(
          await store('import_contacts', {
            sessionHash,
            actorAccountId: account.id,
            requestId: uuid(body.requestId) || '',
            origin: body.origin === 'manual' ? 'manual' : 'import',
            requireConsent: body.requireConsent === true,
            rows: importRows(body.rows),
            ...(consent ? { consent } : {}),
          }),
        );
      }
      if (action === 'sync_templates') {
        const { integration, token, c } = await graphContext(sessionHash);
        const records = await templates({ c, integration, token, fetcher });
        await store('replace_templates', {
          sessionHash,
          actorAccountId: account.id,
          integrationId: integration.id,
          templates: records,
        });
        return reply(await store('templates', { sessionHash, actorAccountId: account.id }));
      }
      // The manager's "continue our conversation" template: submitted to Meta once, then checked on.
      if (action === 'followup_template') {
        if (account.workspaceRole === 'employee') throw new PilotError('manager_required', 403);
        // Convex settles sign-in, plan and role before Meta is asked for anything.
        await store('templates', { sessionHash, actorAccountId: account.id });
        const { business } = await store('overview', { sessionHash, actorAccountId: account.id });
        const { integration, token, c } = await graphContext(sessionHash);
        const states = await followup({ c, integration, token, fetcher, businessName: business.name });
        // Meta has the message by now. A slow list refresh must not report that as a failure: "Check approval" asks again.
        const records = await templates({ c, integration, token, fetcher }).catch(() => null);
        if (records)
          await store('replace_templates', {
            sessionHash,
            actorAccountId: account.id,
            integrationId: integration.id,
            templates: records,
          });
        return reply({
          ...(await store('templates', { sessionHash, actorAccountId: account.id })),
          review: { states, rejected: states.every(x => x.status === 'REJECTED') },
        });
      }
      if (action === 'campaign_preview' || action === 'campaign_create') {
        const values = recipientValues(body.values);
        const { integration, token, c } = await graphContext(sessionHash);
        const limit = await allowance({ c, integration, token, fetcher });
        const mapping = Array.isArray(body.mapping)
          ? body.mapping.slice(0, 20).map(m => ({
              key: String(m?.key || '').slice(0, 60),
              source: String(m?.source || '').slice(0, 50),
              value: String(m?.value ?? '').slice(0, 1024),
            }))
          : [];
        const contactIds = Array.isArray(body.contactIds) ? body.contactIds.slice(0, 500).map(id).filter(Boolean) : [];
        const args = {
          sessionHash,
          actorAccountId: account.id,
          templateId: optionalString(body.templateId, 30) || '',
          mapping,
          contactIds,
          ...(values ? { values } : {}),
          ...(id(body.headerMediaId) ? { headerMediaId: body.headerMediaId } : {}),
          allowance: Number.isFinite(limit) ? Math.min(limit, 1e9) : 1e9,
        };
        if (action === 'campaign_preview') return reply(await store('campaign_preview', args));
        const timezone = body.schedule?.timezone;
        if (!validTimezone(timezone)) throw new PilotError('invalid_timezone');
        let scheduledAt = now();
        if (body.schedule?.mode === 'later') {
          try {
            scheduledAt = zonedLocalToUtc(body.schedule.local, timezone);
          } catch {
            throw new PilotError('invalid_schedule');
          }
        } else if (body.schedule?.mode !== 'now') throw new PilotError('invalid_schedule');
        // Without the owner's own file, an image, video or PDF header sends the template's approved
        // sample, as WhatsApp Manager does. It is copied now so a scheduled send never depends on Meta's link.
        const sample =
          !args.headerMediaId && body.confirm === true
            ? await templateSample({ c, templateId: args.templateId, token, fetcher })
            : null;
        const headerMediaId = sample
          ? await storeTemplateSample({ sample, store, sessionHash, actorAccountId: account.id, fetcher })
          : args.headerMediaId;
        // The browser's request id makes a double-clicked confirmation create one campaign.
        return reply(
          await store('campaign_create', {
            ...args,
            ...(headerMediaId ? { headerMediaId } : {}),
            requestId: uuid(body.requestId) || '',
            confirm: body.confirm === true,
            scheduledAt,
            timezone,
            name: optionalString(body.name, 80) || '',
            origin: body.origin === 'chat' ? 'chat' : 'broadcast',
          }),
        );
      }
      // An image, video or PDF for a template's header: the browser uploads it straight to storage, then registers it.
      if (action === 'campaign_media_upload_url')
        return reply(await store('campaign_media_upload_url', { sessionHash, actorAccountId: account.id }));
      if (action === 'campaign_media_register') {
        const filename = optionalString(body.filename, 120);
        return reply(
          await store('campaign_media_register', {
            sessionHash,
            actorAccountId: account.id,
            storageId: id(body.storageId) || '',
            format: optionalString(body.format, 10) || '',
            ...(filename ? { filename } : {}),
          }),
        );
      }
      // Resend a stopped broadcast to the people who did not get it. Without `confirm` it only reports who
      // would be sent to; the same checks run again when the owner confirms.
      if (action === 'campaign_resend') {
        const { integration, token, c } = await graphContext(sessionHash);
        const limit = await allowance({ c, integration, token, fetcher });
        const args = {
          sessionHash,
          actorAccountId: account.id,
          campaignId: id(body.campaignId) || '',
          allowance: Number.isFinite(limit) ? Math.min(limit, 1e9) : 1e9,
        };
        const looked = await store('campaign_resend', args);
        if (body.confirm !== true) return reply(looked);
        // The first broadcast's header file may be gone by now; the template's approved sample replaces it.
        const sample = looked.preview.needsHeaderMedia
          ? await templateSample({ c, templateId: looked.preview.templateId, token, fetcher })
          : null;
        const headerMediaId = sample
          ? await storeTemplateSample({ sample, store, sessionHash, actorAccountId: account.id, fetcher })
          : undefined;
        return reply(
          await store('campaign_resend', {
            ...args,
            ...(headerMediaId ? { headerMediaId } : {}),
            requestId: uuid(body.requestId) || '',
            confirm: true,
          }),
        );
      }
      // After a payment stop: the owner fixed billing in Meta and asks to check. Only reads Meta, so it is
      // not behind the broadcast switch. The alert clears only when Meta shows a payment method.
      if (action === 'campaign_billing_check') {
        const args = { sessionHash, actorAccountId: account.id, campaignId: id(body.campaignId) || '' };
        // Convex settles plan, role and ownership before anyone's Meta account is read.
        const { campaign } = await store('campaign_detail', args);
        if (campaign.reason !== 'payment_method_required') throw new PilotError('campaign_not_payment_stopped', 409);
        // Meta wouldn't say, and the owner confirms they added a card: their word clears the alert.
        if (body.confirm === true)
          return reply({ funded: true, ...(await store('campaign_billing_checked', { ...args, confirm: true })) });
        const funded = await fundingSourceOrUnknown(sessionHash);
        if (!funded) return reply({ funded });
        return reply({ funded: true, ...(await store('campaign_billing_checked', args)) });
      }
      if (action === 'campaign_cancel')
        return reply(
          await store('campaign_cancel', {
            sessionHash,
            actorAccountId: account.id,
            campaignId: id(body.campaignId) || '',
          }),
        );
      throw new PilotError('invalid_action');
    } catch (e) {
      return sendPilotError(res, e, { fallback: 'dashboard_unavailable', vary: 'Cookie' });
    }
  };
}
