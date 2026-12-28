import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { blueHarness, seedTenant } from './helpers/blue-tenant.mjs';
import { SECRET } from './helpers/convex-memory.mjs';
import { displayName } from '../convex/blueContacts.js';
import { createDashboardApi } from '../api/_lib/layla/dashboard-api.js';
import { GREEN_CLOUD as BLUE_CLOUD } from './helpers/green-env.mjs';

async function twoTenants() {
  const h = blueHarness();
  await h.enable();
  const a = await seedTenant(h.m, { name: 'a', plan: 'ascend' });
  const b = await seedTenant(h.m, { name: 'b', plan: 'ascend', phone: '9999', waba: '8888', sender: '96890000001' });
  await h.messaging('activate', { sessionHash: a.sessionHash });
  await h.messaging('activate', { sessionHash: b.sessionHash });
  return { h, a, b };
}

test('dashboard lists, threads, edits, deletes and exports only the signed-in tenant', async () => {
  const { h, a, b } = await twoTenants();
  await h.inbound(a, { from: '96891111111', text: 'Do you have villas?' });
  await h.inbound(b, { from: '96892222222', text: 'Hello from B' });
  const listA = (await h.dashboard('conversations', { sessionHash: a.sessionHash })).value.items;
  assert.equal(listA.length, 1);
  assert.equal(listA[0].contact.number, '96891111111');
  const listB = (await h.dashboard('conversations', { sessionHash: b.sessionHash })).value.items;
  const foreignConversation = listB[0].id,
    foreignContact = listB[0].contact.id;
  for (const [operation, args] of [
    ['thread', { conversationId: foreignConversation }],
    ['export_chat', { conversationId: foreignConversation }],
  ]) {
    assert.equal(
      (await h.dashboard(operation, { sessionHash: a.sessionHash, ...args })).reason,
      'conversation_not_found',
      operation,
    );
  }
  assert.equal(
    (
      await h.dashboard('contact_update', {
        sessionHash: a.sessionHash,
        contactId: foreignContact,
        patch: { ownerName: 'Stolen' },
      })
    ).reason,
    'contact_not_found',
  );
  assert.equal(
    (await h.dashboard('contact_delete', { sessionHash: a.sessionHash, contactId: foreignContact, confirm: true }))
      .reason,
    'contact_not_found',
  );
  // A message id is not a conversation id, even inside the same tenant.
  const [message] = h.m.table('blueMessages').filter(r => r.accountId === a.accountId);
  assert.equal(
    (await h.dashboard('thread', { sessionHash: a.sessionHash, conversationId: message._id })).reason,
    'conversation_not_found',
  );
  const contactsA = (await h.dashboard('contacts', { sessionHash: a.sessionHash })).value.items;
  assert.deepEqual(
    contactsA.map(c => c.number),
    ['96891111111'],
  );
  const exported = JSON.stringify((await h.dashboard('export_account', { sessionHash: a.sessionHash })).value);
  assert(!exported.includes('Hello from B') && exported.includes('Do you have villas?'));
  assert.equal((await h.dashboard('overview', { sessionHash: 'f'.repeat(64) })).reason, 'sign_in_required');
});

test('name priority is owner edit, then customer-provided name, then WhatsApp profile, then number', async () => {
  const { h, a } = await twoTenants();
  await h.inbound(a, { from: '96893333333', text: 'Hi', intent: 'greeting' });
  let contact = h.m.table('blueContacts')[0];
  assert.deepEqual(displayName(contact), { name: '+96893333333', source: 'number' });
  await h.inbound(a, { from: '96893333333', text: 'Hello there', profileName: 'Sara WA' });
  contact = h.m.table('blueContacts')[0];
  assert.deepEqual(displayName(contact), { name: 'Sara WA', source: 'whatsapp' });
  await h.inbound(a, { from: '96893333333', text: 'My name is Sara Ahmed and I want to rent' });
  contact = h.m.table('blueContacts')[0];
  assert.deepEqual(displayName(contact), { name: 'Sara Ahmed', source: 'customer' });
  const edited = await h.dashboard('contact_update', {
    sessionHash: a.sessionHash,
    contactId: contact._id,
    patch: { ownerName: 'Sara (VIP)' },
  });
  assert.equal(edited.value.contact.name, 'Sara (VIP)');
  assert.equal(edited.value.contact.nameSource, 'owner');
  await h.inbound(a, { from: '96893333333', text: 'my name is Someone Else', profileName: 'Another' });
  assert.equal(displayName(h.m.table('blueContacts')[0]).name, 'Sara (VIP)');
});

test('pre-dashboard conversations are linked lazily and paginate without repeats', async () => {
  const { h, a } = await twoTenants();
  for (let i = 0; i < 30; i++) {
    h.m.advance(1000);
    await h.m.db.insert('blueConversations', {
      key: `${a.integration.id}:9689000${String(i).padStart(4, '0')}`,
      integrationId: a.integration.id,
      accountId: a.accountId,
      number: `9689000${String(i).padStart(4, '0')}`,
      lastInbound: h.m.now(),
      takeover: false,
      optout: i === 3,
      updatedAt: h.m.now(),
    });
  }
  assert.equal((await h.dashboard('overview', { sessionHash: a.sessionHash })).value.migrationPending, true);
  const first = (await h.dashboard('conversations', { sessionHash: a.sessionHash, limit: 20 })).value;
  const second = (await h.dashboard('conversations', { sessionHash: a.sessionHash, limit: 20, cursor: first.cursor }))
    .value;
  const ids = [...first.items, ...second.items].map(i => i.id);
  assert.equal(ids.length, 30);
  assert.equal(new Set(ids).size, 30);
  assert.equal(second.cursor, null);
  assert.equal(h.m.table('blueConversations').filter(r => !r.contactId).length, 0);
  assert.equal((await h.dashboard('overview', { sessionHash: a.sessionHash })).value.migrationPending, false);
  // A legacy opt-out survives linking.
  assert.equal(h.m.table('blueContacts').find(c => c.waId === '96890000003').optout, true);
});

test('deleting a contact removes readable data, keeps a hashed opt-out tombstone and never revives sends', async () => {
  const { h, a } = await twoTenants();
  await h.inbound(a, { from: '96894444444', text: 'I want to buy a villa in Seeb', profileName: 'Khalid' });
  const job = h.m.table('blueMessages').find(r => r.direction === 'out');
  await h.m.db.patch(job._id, { status: 'attempting' });
  await h.inbound(a, { from: '96894444444', text: 'stop', intent: 'optout', reply: null });
  const contact = h.m.table('blueContacts')[0];
  assert.equal(contact.optout, true);
  assert.equal(
    (await h.dashboard('contact_delete', { sessionHash: a.sessionHash, contactId: contact._id })).reason,
    'confirmation_required',
  );
  assert.equal(
    (await h.dashboard('contact_delete', { sessionHash: a.sessionHash, contactId: contact._id, confirm: true })).ok,
    true,
  );
  const tomb = h.m.table('blueContacts')[0];
  assert.equal(tomb.state, 'deleted');
  assert.equal(tomb.optout, true);
  for (const key of ['waId', 'ownerName', 'customerName', 'profileName', 'searchText'])
    assert.equal(tomb[key], undefined, key);
  assert.equal(JSON.stringify(tomb).includes('96894444444'), false);
  assert.equal(h.m.table('blueConversations').length, 0);
  const kept = h.m.table('blueMessages');
  assert.deepEqual(
    kept.map(r => [r.status, r.text]),
    [['attempting', undefined]],
  );
  // The same customer writing again is a new contact that inherits the opt-out.
  await h.inbound(a, { from: '96894444444', text: 'Hello again' });
  const fresh = h.m.table('blueContacts').find(c => c.state === 'active');
  assert.equal(fresh.optout, true);
  assert.equal(fresh.consent.status, 'revoked');
  assert.equal(h.m.table('blueMessages').filter(r => r.direction === 'out' && r.status === 'queued').length, 0);
});

test('exports carry only readable retained data and no internal identifiers or credentials', async () => {
  const { h, a } = await twoTenants();
  await h.inbound(a, { from: '96895555555', text: 'Villa for rent please' });
  const person = h.m.table('blueConversations')[0];
  h.m.advance(31 * 86400000);
  await h.inbound(a, { from: '96895555555', text: 'Still interested' });
  const chat = (await h.dashboard('export_chat', { sessionHash: a.sessionHash, conversationId: person._id })).value;
  const json =
    JSON.stringify(chat) + JSON.stringify((await h.dashboard('export_contacts', { sessionHash: a.sessionHash })).value);
  // Chats are kept until the owner deletes them, so the 31-day-old exchange is still there.
  assert.equal(chat.messages.length, 4);
  assert.equal(chat.messages[0].text, 'Villa for rent please');
  assert.equal(chat.messages[2].text, 'Still interested');
  // A filler reply to a month-old question is not captured as the area.
  assert.equal(
    h.m.table('blueContacts')[0].fields.some(f => f.value === 'Still interested'),
    false,
  );
  for (const secret of [
    a.integration.id,
    a.sessionHash,
    h.m.table('blueContacts')[0].numberHash,
    person._id,
    'credential',
    a.accountId,
    'providerId',
  ]) {
    assert.equal(json.includes(secret), false, `export leaked ${secret}`);
  }
});

test('message text is kept until deleted, and removed text is never shown', async () => {
  const { h, a } = await twoTenants();
  await h.inbound(a, { text: 'Retention check' });
  const incoming = h.m.table('blueMessages').find(r => r.direction === 'in');
  h.m.advance(400 * 86400000);
  await h.maintain();
  const thread = (await h.dashboard('thread', { sessionHash: a.sessionHash, conversationId: incoming.conversationId }))
    .value;
  assert.equal(thread.messages[0].text, 'Retention check');
  await h.m.db.patch(incoming._id, { textExpiresAt: h.m.now() - 1 });
  const expired = (await h.dashboard('thread', { sessionHash: a.sessionHash, conversationId: incoming.conversationId }))
    .value;
  assert.equal(expired.messages[0].text, null);
  assert.equal(expired.messages[0].textExpired, true);
});

test('leave-this-chat blocks queued bot replies, resume never replays them, and owner replies need the 24-hour window', async () => {
  const { h, a } = await twoTenants();
  await h.inbound(a, { from: '96896666666', text: 'What services?' });
  const person = h.m.table('blueConversations')[0];
  const queued = h.m.table('blueMessages').find(r => r.direction === 'out');
  assert.equal(queued.status, 'queued');
  await h.messaging('takeover', { sessionHash: a.sessionHash, conversationId: person._id });
  assert.equal((await h.m.db.get(queued._id)).status, 'blocked');
  await h.messaging('resume_conversation', { sessionHash: a.sessionHash, conversationId: person._id });
  assert.equal((await h.m.db.get(queued._id)).status, 'blocked');
  assert.equal((await h.messaging('claim', { jobId: queued._id, intent: 'x' })).value, null);
  const item = (await h.dashboard('conversations', { sessionHash: a.sessionHash })).value.items[0];
  assert.equal(item.windowOpenUntil, person.lastInbound + 86400000);
  h.m.advance(86400001);
  assert.equal(
    (
      await h.messaging('manual_reply', {
        sessionHash: a.sessionHash,
        conversationId: person._id,
        text: 'Late reply',
        requestId: randomUUID(),
      })
    ).reason,
    'window_closed',
  );
});

const response = () => ({
  headers: {},
  getHeader(k) {
    return this.headers[k];
  },
  setHeader(k, v) {
    this.headers[k] = v;
  },
  status(n) {
    this.statusCode = n;
  },
  end(v) {
    this.body = JSON.parse(v);
  },
});
const apiEnv = {
  CONVEX_CLOUD_URL: BLUE_CLOUD,
  PUBLIC_SITE_ORIGIN: 'https://www.bznsflowai.com',
  BLUE_REVIEW_SERVICE_SECRET: SECRET,
  BLUE_DASHBOARD_ENABLED: 'true',
  LAYLA_CREDENTIAL_ENCRYPTION_KEY: 'b'.repeat(64),
};
const request = (method, body, headers = {}) => ({
  method,
  headers: {
    host: 'www.bznsflowai.com',
    origin: 'https://www.bznsflowai.com',
    cookie: `bf_session=${'f'.repeat(64)}; bf_csrf=${'e'.repeat(64)}`,
    'x-csrf-token': 'e'.repeat(64),
    ...headers,
  },
  body,
});

test('dashboard API requires sign-in, a saved setup, its gate and CSRF, and derives the tenant from the session only', async () => {
  const calls = [];
  const store = async (operation, args) => {
    calls.push({ operation, args });
    return operation === 'overview' ? { messaging: { broadcastAvailable: true }, connected: true } : { items: [] };
  };
  const run = async (options, req) => {
    const res = response();
    await createDashboardApi({ env: apiEnv, store, ...options })(req, res);
    return res;
  };
  assert.equal((await run({ accounts: async () => null }, request('GET'))).statusCode, 401);
  assert.equal(
    (await run({ accounts: async () => ({ id: 'acct', email: 'a@example.com', draftHash: null }) }, request('GET')))
      .body.reason,
    'setup_required',
  );
  const signedIn = { accounts: async () => ({ id: 'acct', email: 'a@example.com', draftHash: 'd'.repeat(64) }) };
  const off = response();
  await createDashboardApi({ env: { ...apiEnv, BLUE_DASHBOARD_ENABLED: 'false' }, store, ...signedIn })(
    request('GET'),
    off,
  );
  assert.equal(off.statusCode, 503);
  assert.equal(
    (await run(signedIn, request('POST', { action: 'contacts' }, { origin: 'https://evil.invalid' }))).statusCode,
    403,
  );
  assert.equal(
    (await run(signedIn, request('POST', { action: 'contacts' }, { 'x-csrf-token': 'bad' }))).statusCode,
    403,
  );
  const ok = await run(
    signedIn,
    request('POST', { action: 'contacts', sessionHash: 'a'.repeat(64), accountId: 'other', integrationId: 'other' }),
  );
  assert.equal(ok.statusCode, 200);
  assert.deepEqual(calls.at(-1), {
    operation: 'contacts',
    args: { sessionHash: 'd'.repeat(64), actorAccountId: 'acct' },
  });
  // Template sync is not behind the broadcast switch: without a connected WhatsApp it asks for the connection.
  assert.equal(
    (await run({ ...signedIn, reviews: async () => null }, request('POST', { action: 'sync_templates' }))).body.reason,
    'connection_not_ready',
  );
  assert.equal(
    (await run(signedIn, request('POST', { action: 'campaign_create' }))).body.reason,
    'broadcast_unavailable',
    'sending stays behind the switch',
  );
  // Preview sends nothing, so it is not behind the switch either; it still needs the WhatsApp connection.
  assert.equal(
    (
      await run(
        { ...signedIn, reviews: async () => null },
        request('POST', { action: 'campaign_preview', templateId: '1', contactIds: ['c1'] }),
      )
    ).body.reason,
    'connection_not_ready',
  );
  assert.equal(
    (await run(signedIn, request('POST', { action: 'campaign_preview', values: 'nope' }))).body.reason,
    'invalid_recipients',
  );
  const overview = await run(signedIn, request('GET'));
  assert.equal(overview.body.broadcastEnabled, false);
  assert.equal(overview.body.founderPreview, false);
  const founder = await run(
    { accounts: async () => ({ id: 'founder', email: ' AHMED@BZNSFLOWAI.COM ', draftHash: 'd'.repeat(64) }) },
    request('GET'),
  );
  assert.equal(founder.body.founderPreview, true, 'founder capability comes from the authenticated normalized email');
  // Vercel gate on, durable Convex gate off: templates may sync, campaigns stay off.
  const apiOn = response();
  await createDashboardApi({
    env: { ...apiEnv, BLUE_BROADCAST_ENABLED: 'true', BLUE_LIVE_MESSAGING_ENABLED: 'true' },
    store: async op => (op === 'overview' ? { messaging: { broadcastAvailable: false } } : { templates: [] }),
    ...signedIn,
  })(request('GET'), apiOn);
  assert.deepEqual([apiOn.body.broadcastApiEnabled, apiOn.body.broadcastEnabled], [true, false]);
});

test('the resend action looks first, then sends; a lost header file is replaced by the template’s sample', async () => {
  const { sealToken, credentialContext } = await import('../api/_lib/layla/customer-meta.js');
  const env = { ...apiEnv, BLUE_BROADCAST_ENABLED: 'true', BLUE_LIVE_MESSAGING_ENABLED: 'true' };
  const sessionHash = 'd'.repeat(64);
  const integration = { id: 'i1', phoneNumberId: '1', wabaId: '2', path: 'new_number' };
  integration.credential = sealToken('synthetic-token-value', credentialContext(sessionHash, integration), env);
  const requestId = randomUUID();
  const run = async (body, { needsHeaderMedia = false, options = {} } = {}) => {
    const calls = [];
    const store = async (operation, args) => {
      calls.push([operation, args]);
      if (operation === 'campaign_media_upload_url') return { url: 'https://upload.invalid/u' };
      if (operation === 'campaign_media_register') return { media: { id: 'media9' } };
      return args.confirm
        ? { campaign: { id: 'c2' }, excluded: [] }
        : { preview: { eligible: [{}], excluded: [], cap: 100, templateId: '222', needsHeaderMedia } };
    };
    const res = response();
    await createDashboardApi({
      env,
      store,
      accounts: async () => ({ id: 'acct', email: 'a@example.com', draftHash: sessionHash }),
      reviews: async () => ({ status: 'connected', integration }),
      allowance: async () => 250,
      templateSample: async ({ templateId }) => ({
        templateId,
        format: 'IMAGE',
        contentType: 'image/jpeg',
        bytes: 'x',
      }),
      fetcher: async () => ({ ok: true, json: async () => ({ storageId: 'kg2abc' }) }),
      ...options,
    })(request('POST', { action: 'campaign_resend', campaignId: 'c1', ...body }), res);
    return { res, calls };
  };
  const looked = await run({});
  assert.equal(looked.res.body.preview.cap, 100);
  assert.deepEqual(looked.calls, [
    ['campaign_resend', { sessionHash, actorAccountId: 'acct', campaignId: 'c1', allowance: 250 }],
  ]);
  const sent = await run({ confirm: true, requestId, allowance: 9999, headerMediaId: 'theirs' });
  assert.equal(sent.res.body.campaign.id, 'c2');
  assert.deepEqual(sent.calls.at(-1), [
    'campaign_resend',
    { sessionHash, actorAccountId: 'acct', campaignId: 'c1', allowance: 250, requestId, confirm: true },
  ]);
  const replaced = await run({ confirm: true, requestId }, { needsHeaderMedia: true });
  assert.deepEqual(
    replaced.calls.map(c => c[0]),
    ['campaign_resend', 'campaign_media_upload_url', 'campaign_media_register', 'campaign_resend'],
  );
  assert.equal(replaced.calls.at(-1)[1].headerMediaId, 'media9');
  const off = await run({}, { options: { env: apiEnv } });
  assert.equal(off.res.body.reason, 'broadcast_unavailable', 'resending stays behind the broadcast switch');
});

test('check again asks Meta for the payment method and clears the payment alert only when Meta shows one', async () => {
  const { sealToken, credentialContext } = await import('../api/_lib/layla/customer-meta.js');
  const { PilotError } = await import('../api/_lib/layla/config.js');
  const sessionHash = 'd'.repeat(64);
  const integration = { id: 'i1', phone: '1', waba: '2', path: 'new_number' };
  integration.credential = sealToken('synthetic-token-value', credentialContext(sessionHash, integration), apiEnv);
  const run = async (funding, { detail = { id: 'c1', reason: 'payment_method_required' }, refuse, body = {} } = {}) => {
    const calls = [],
      asked = [];
    const res = response();
    await createDashboardApi({
      env: apiEnv,
      store: async (operation, args) => {
        calls.push([operation, args]);
        if (operation === 'campaign_detail') {
          if (refuse) throw new PilotError(refuse, 403);
          return { campaign: detail };
        }
        return { campaign: { id: 'c1', billingCheckedAt: 1 } };
      },
      accounts: async () => ({ id: 'acct', email: 'a@example.com', draftHash: sessionHash }),
      reviews: async () => ({ status: 'connected', integration }),
      fundingSource: async args => {
        asked.push(args.integration.waba);
        return funding();
      },
    })(request('POST', { action: 'campaign_billing_check', campaignId: 'c1', ...body }), res);
    return { res, ops: calls.map(c => c[0]), calls, asked };
  };
  const args = { sessionHash, actorAccountId: 'acct', campaignId: 'c1' };
  // Broadcast sending is off in apiEnv: checking reads Meta only, so it is not behind that switch.
  const found = await run(async () => '555');
  assert.deepEqual(found.asked, ['2']);
  assert.equal(found.res.body.funded, true);
  assert.deepEqual(found.calls, [
    ['campaign_detail', args],
    ['campaign_billing_checked', args],
  ]);
  assert.equal(found.res.body.campaign.billingCheckedAt, 1);

  const missing = await run(async () => null);
  assert.equal(missing.res.body.funded, false);
  assert.deepEqual(missing.ops, ['campaign_detail'], 'nothing is cleared while Meta shows no payment method');

  // A timeout or network failure: Meta never answered, so the owner is told to try again.
  const down = await run(async () => {
    throw new PilotError('meta_connection_unavailable', 502);
  });
  assert.equal(down.res.body.reason, 'meta_connection_unavailable');
  assert.deepEqual(down.ops, ['campaign_detail']);

  // Meta answered but refused the field: it can't confirm either way, and nothing is cleared.
  const refused = await run(async () => {
    const error = new PilotError('meta_connection_unavailable', 502);
    error.providerCode = 200;
    throw error;
  });
  assert.equal(refused.res.statusCode, 200);
  assert.equal(refused.res.body.funded, null);
  assert.deepEqual(refused.ops, ['campaign_detail']);

  // Plan, role and ownership are settled in Convex before anyone's Meta account is read.
  const employee = await run(async () => '555', { refuse: 'manager_required' });
  assert.equal(employee.res.body.reason, 'manager_required');
  assert.deepEqual(employee.asked, []);
  const other = await run(async () => '555', { detail: { id: 'c1', reason: null } });
  assert.equal(other.res.body.reason, 'campaign_not_payment_stopped');
  assert.deepEqual(other.asked, []);

  // The owner's own confirmation hides the alert without asking Meta.
  const owner = await run(async () => null, { body: { confirm: true } });
  assert.deepEqual(owner.asked, []);
  assert.deepEqual(owner.calls, [
    ['campaign_detail', args],
    ['campaign_billing_checked', { ...args, confirm: true }],
  ]);
  assert.equal(owner.res.body.funded, true);
});

test('the follow-up set-up is the manager’s, checks the plan before Meta, and a long delete runs until done', async () => {
  const { sealToken, credentialContext } = await import('../api/_lib/layla/customer-meta.js');
  const sessionHash = 'd'.repeat(64);
  const integration = { id: 'i1', phone: '1', waba: '2', path: 'new_number' };
  integration.credential = sealToken('synthetic-token-value', credentialContext(sessionHash, integration), apiEnv);
  let passes = 0;
  const run = async (body, account = {}) => {
    const ops = [],
      named = [];
    const res = response();
    await createDashboardApi({
      env: apiEnv,
      store: async operation => {
        ops.push(operation);
        if (operation === 'overview') return { business: { name: 'Muscat Homes' } };
        if (operation === 'contact_delete') return { deleted: ++passes === 3 };
        return { templates: [] };
      },
      accounts: async () => ({ id: 'acct', email: 'a@example.com', draftHash: sessionHash, ...account }),
      reviews: async () => ({ status: 'connected', integration }),
      templates: async () => [],
      followup: async ({ businessName }) => {
        named.push(businessName);
        return [
          { language: 'ar', status: 'PENDING' },
          { language: 'en', status: 'REJECTED' },
        ];
      },
    })(request('POST', body), res);
    return { body: res.body, ops, named };
  };
  const employee = await run({ action: 'followup_template' }, { workspaceRole: 'employee' });
  assert.equal(employee.body.reason, 'manager_required');
  assert.deepEqual(employee.named, []);
  const owner = await run({ action: 'followup_template' });
  assert.deepEqual(owner.named, ['Muscat Homes']);
  assert.deepEqual(owner.ops, ['templates', 'overview', 'replace_templates', 'templates']);
  assert.equal(owner.body.review.rejected, false);
  const removed = await run({ action: 'contact_delete', contactId: 'c1', confirm: true });
  assert.equal(removed.body.deleted, true);
  assert.equal(removed.ops.length, 3);
});
