// A WhatsApp alert to Ahmed for each new free-audit booking (Ahmed, 2026-12-05), sent from
// BznsFlow's WhatsApp Business number with the approved utility template below. WhatsApp only
// lets a business open a conversation with an approved template, so free text is never used.
//
// Its own settings, apart from Layla's: AUDIT_WHATSAPP_TOKEN (a permanent System User token for
// the BznsFlow WhatsApp account), AUDIT_WHATSAPP_PHONE_NUMBER_ID (the sending number's ID) and
// AUDIT_WHATSAPP_TO (Ahmed's number, E.164 digits, no +). Off unless AUDIT_WHATSAPP_ALERT_ENABLED
// is true. It does not touch customer chats, broadcasts or LAYLA_META_KILL_SWITCH, and a failure
// here never affects the booking or its email (api/_lib/audit-api.js).

export const AUDIT_ALERT_TEMPLATE = Object.freeze({
  name: 'audit_booking_alert',
  language: 'en',
  category: 'UTILITY',
  // {{1}} name, {{2}} business, {{3}} time in Muscat, {{4}} phone.
  body: 'New free audit booking: {{1}} from {{2}}, {{3}} (Muscat time). Phone: {{4}}. Details are in your Audits tab.',
  example: ['Sara', 'Nour Trading', 'Monday 7 December at 11:00', '+968 9000 0000'],
});

const DIGITS = /^\d{8,15}$/;
const TIMEOUT_MS = 8000;
const MAX_PARAM = 60;

/** Meta rejects template parameters with newlines, tabs or 4+ spaces in a row; keep them short. */
const param = (value, fallback = '—') => {
  const text = String(value || '')
    .replace(/[\x00-\x1f\x7f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_PARAM);
  return text || fallback;
};

const when = at =>
  new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Muscat',
  }).format(new Date(at));

/** The Graph API version the alert calls; bump it with Meta's deprecation schedule. */
export const AUDIT_ALERT_GRAPH_VERSION = 'v25.0';

/** The alert's configuration, or why it is off. */
export function auditAlertConfig(env = process.env) {
  if (env.AUDIT_WHATSAPP_ALERT_ENABLED !== 'true') return { ready: false, reason: 'disabled' };
  const to = String(env.AUDIT_WHATSAPP_TO || '').replace(/^\+/, '');
  const phone = String(env.AUDIT_WHATSAPP_PHONE_NUMBER_ID || '');
  const token = String(env.AUDIT_WHATSAPP_TOKEN || '');
  if (!DIGITS.test(to)) return { ready: false, reason: 'invalid_recipient' };
  if (!/^\d{1,30}$/.test(phone) || !token) return { ready: false, reason: 'sender_not_configured' };
  return { ready: true, to, phone, token, version: AUDIT_ALERT_GRAPH_VERSION };
}

/** The Cloud API request body for one booking. */
export function auditAlertMessage(booking, to) {
  return {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to,
    type: 'template',
    biz_opaque_callback_data: `audit-${booking.id}`,
    template: {
      name: AUDIT_ALERT_TEMPLATE.name,
      language: { code: AUDIT_ALERT_TEMPLATE.language },
      components: [
        {
          type: 'body',
          parameters: [
            param(booking.name),
            param(booking.business),
            param(when(booking.startAt)),
            param(booking.phone),
          ].map(text => ({ type: 'text', text })),
        },
      ],
    },
  };
}

/**
 * Sends the alert. Resolves { sent: false, reason } when it is switched off or not configured;
 * throws an error with a `code` when Meta refuses or does not answer.
 */
export async function sendAuditWhatsApp({ env = process.env, fetcher = fetch, booking }) {
  const config = auditAlertConfig(env);
  if (!config.ready) return { sent: false, reason: config.reason };
  let response;
  try {
    response = await fetcher(`https://graph.facebook.com/${config.version}/${config.phone}/messages`, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { Authorization: `Bearer ${config.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(auditAlertMessage(booking, config.to)),
    });
  } catch {
    throw Object.assign(new Error('audit WhatsApp alert: no answer from Meta'), { code: 'audit_whatsapp_unreachable' });
  }
  let body = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  const id = body?.messages?.[0]?.id;
  if (!response.ok || !id) {
    const metaCode = Number(body?.error?.code) || response.status;
    throw Object.assign(new Error(`audit WhatsApp alert refused (${metaCode})`), {
      code: 'audit_whatsapp_refused',
      metaCode,
    });
  }
  return { sent: true, id };
}
