// The WhatsApp alert Ahmed gets for each free-audit booking (api/_lib/audit-whatsapp.js).
// A fake fetcher stands in for Meta: nothing here reaches the network.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AUDIT_ALERT_TEMPLATE,
  auditAlertConfig,
  auditAlertMessage,
  sendAuditWhatsApp,
} from '../api/_lib/audit-whatsapp.js';
import { createAuditApi } from '../api/_lib/audit-api.js';
import { GREEN_ORIGIN } from './helpers/green-env.mjs';

const live = {
  AUDIT_WHATSAPP_ALERT_ENABLED: 'true',
  AUDIT_WHATSAPP_TO: '96890000001',
  AUDIT_WHATSAPP_PHONE_NUMBER_ID: '123456789',
  AUDIT_WHATSAPP_TOKEN: 'test-token',
};
const booking = {
  id: 'auditBookings_7',
  startAt: Date.UTC(2026, 11, 7, 7, 0), // Monday 7 December, 11:00 Muscat
  name: 'Sara\nAl\tHarthi',
  business: 'Nour Trading',
  phone: '+968 9000 0000',
  email: 'sara@example.com',
  lang: 'en',
};
const meta = (status, body) => {
  const calls = [];
  const fetcher = async (url, init) => {
    calls.push({ url, init, body: JSON.parse(init.body) });
    return { ok: status < 300, status, json: async () => body };
  };
  return { calls, fetcher };
};

test('the alert is off unless switched on and fully configured', () => {
  assert.deepEqual(auditAlertConfig({}), { ready: false, reason: 'disabled' });
  assert.equal(auditAlertConfig({ ...live, AUDIT_WHATSAPP_ALERT_ENABLED: 'yes' }).reason, 'disabled');
  assert.equal(auditAlertConfig({ ...live, AUDIT_WHATSAPP_TO: '' }).reason, 'invalid_recipient');
  assert.equal(auditAlertConfig({ ...live, AUDIT_WHATSAPP_TO: '+968 9000' }).reason, 'invalid_recipient');
  assert.equal(auditAlertConfig({ ...live, AUDIT_WHATSAPP_TOKEN: '' }).reason, 'sender_not_configured');
  assert.equal(auditAlertConfig({ ...live, AUDIT_WHATSAPP_PHONE_NUMBER_ID: 'abc' }).reason, 'sender_not_configured');
  // Layla's own credentials are never borrowed.
  assert.equal(
    auditAlertConfig({
      AUDIT_WHATSAPP_ALERT_ENABLED: 'true',
      AUDIT_WHATSAPP_TO: '96890000001',
      LAYLA_META_ACCESS_TOKEN: 'x',
      LAYLA_META_PHONE_NUMBER_ID: '1',
    }).reason,
    'sender_not_configured',
  );
  assert.equal(auditAlertConfig({ ...live, AUDIT_WHATSAPP_TO: '+96890000001' }).to, '96890000001');
});

test('the message uses the approved template with clean, short parameters', () => {
  const message = auditAlertMessage(booking, '96890000001');
  assert.equal(message.type, 'template');
  assert.deepEqual(message.template.language, { code: 'en' });
  assert.equal(message.template.name, AUDIT_ALERT_TEMPLATE.name);
  const params = message.template.components[0].parameters.map(p => p.text);
  assert.deepEqual(params, ['Sara Al Harthi', 'Nour Trading', 'Monday 7 December at 11:00', '+968 9000 0000']);
  for (const text of params) assert.doesNotMatch(text, /[\n\t]| {4}/);
  assert.equal(AUDIT_ALERT_TEMPLATE.body.match(/\{\{\d\}\}/g).length, params.length);
  assert.equal(AUDIT_ALERT_TEMPLATE.example.length, params.length);
  const blank = auditAlertMessage({ ...booking, business: '', phone: undefined }, '96890000001');
  const blankParams = blank.template.components[0].parameters.map(p => p.text);
  assert.deepEqual([blankParams[1], blankParams[3]], ['—', '—'], 'empty fields still send a valid parameter');
});

test('sending posts once to the business number and reports Meta refusals with a code', async () => {
  const ok = meta(200, { messages: [{ id: 'wamid.1' }] });
  assert.deepEqual(await sendAuditWhatsApp({ env: live, fetcher: ok.fetcher, booking }), { sent: true, id: 'wamid.1' });
  assert.equal(ok.calls.length, 1);
  assert.equal(ok.calls[0].url, 'https://graph.facebook.com/v25.0/123456789/messages');
  assert.equal(ok.calls[0].init.headers.Authorization, 'Bearer test-token');
  assert.equal(ok.calls[0].body.to, '96890000001');

  const off = meta(200, {});
  assert.deepEqual(await sendAuditWhatsApp({ env: {}, fetcher: off.fetcher, booking }), {
    sent: false,
    reason: 'disabled',
  });
  assert.equal(off.calls.length, 0, 'switched off sends nothing');

  const refused = meta(400, { error: { code: 132001 } });
  await assert.rejects(sendAuditWhatsApp({ env: live, fetcher: refused.fetcher, booking }), {
    code: 'audit_whatsapp_refused',
    metaCode: 132001,
  });
  await assert.rejects(
    sendAuditWhatsApp({
      env: live,
      fetcher: async () => {
        throw new Error('network down');
      },
      booking,
    }),
    { code: 'audit_whatsapp_unreachable' },
  );
});

const request = body => ({
  method: 'POST',
  body,
  url: '/api/lead?op=audit',
  headers: { host: 'www.bznsflowai.com', origin: GREEN_ORIGIN },
});
const response = () => ({
  headers: {},
  setHeader(k, v) {
    this.headers[k] = v;
  },
  getHeader(k) {
    return this.headers[k];
  },
  status(n) {
    this.statusCode = n;
  },
  end(v) {
    this.body = JSON.parse(v);
  },
});

test('a booking alerts Ahmed, and a failed alert never loses the booking or the email', async () => {
  const env = { PUBLIC_SITE_ORIGIN: GREEN_ORIGIN, VERCEL_ENV: 'production', ...live };
  const alerts = [];
  const emails = [];
  const api = whatsapp =>
    createAuditApi({
      env,
      store: async () => ({ booking }),
      rate: async () => ({ ip_hits: 0 }),
      email: async input => emails.push(input),
      whatsapp,
    });
  const body = { startAt: booking.startAt, name: 'Sara', email: 'sara@example.com', lang: 'en' };

  const sent = response();
  await api(async input => {
    alerts.push(input.booking.id);
    return { sent: true, id: 'wamid.2' };
  })(request(body), sent);
  assert.deepEqual(
    [sent.statusCode, sent.body],
    [200, { ok: true, booking: { startAt: booking.startAt }, emailed: true }],
  );
  assert.deepEqual(alerts, ['auditBookings_7']);

  const failed = response();
  await api(async () => {
    throw Object.assign(new Error('refused'), { code: 'audit_whatsapp_refused' });
  })(request(body), failed);
  assert.deepEqual([failed.statusCode, failed.body.ok, failed.body.emailed], [200, true, true]);
  assert.equal(emails.length, 2, 'the email still went out');
});
