// What a customer shares that is neither typed words nor a file: a location, contact card, catalog order, form
// or an Instagram post, as plain text the owner can open and Layla can read. The text lives in the message's own
// `text`, so retention, exports and deletion cover it. Pure: it never fetches a link a customer sent.
export const SHARED_KINDS = Object.freeze(['location', 'contact', 'order', 'form', 'link', 'unsupported']);
// Pins, "keep in chat" and reactions arrive as unsupported messages, but nobody wrote anything to answer.
const NOT_A_MESSAGE = ['reaction', 'pin', 'keep_in_chat'];
const TEXT_MAX = 1000;
const MAX_CONTACTS = 5;
const MAX_ROWS = 20;
// Before 2026-12-28 the content was not kept: these rows can only say so.
const LEGACY = [
  '[The customer sent a location, contact card or message type you cannot read]',
  '[The customer sent a photo, voice note or file]',
  '[Message needs human attention]',
];
export const isLegacyPlaceholder = text => LEGACY.includes(text);

const line = (value, max = 200) =>
  (typeof value === 'string' || typeof value === 'number' ? String(value) : '')
    .replace(/[\x00-\x1f\x7f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
const list = value => (Array.isArray(value) ? value : []);
const join = lines => lines.filter(Boolean).join('\n').slice(0, TEXT_MAX);
/** A link that fits whole: a cut link would open the wrong page. */
const link = value => {
  const url = line(value, 2000);
  return /^https?:\/\/\S+$/i.test(url) && url.length <= 700 ? url : '';
};

function locationText(location) {
  const { latitude, longitude, name, address, url } = location || {};
  const placed =
    Number.isFinite(latitude) && Number.isFinite(longitude) && Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180;
  return join([
    line(name, 120),
    line(address),
    placed ? `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}` : '',
    link(url),
  ]);
}
function contactText(contacts) {
  return list(contacts)
    .slice(0, MAX_CONTACTS)
    .map(c =>
      join([
        line(c?.name?.formatted_name || c?.name?.first_name, 120),
        line(c?.org?.company, 120),
        ...list(c?.phones)
          .slice(0, 4)
          .map(p => line(p?.phone, 30) || (/^\d{7,15}$/.test(p?.wa_id || '') ? `+${p.wa_id}` : '')),
        ...list(c?.emails)
          .slice(0, 2)
          .map(e => line(e?.email, 120)),
      ]),
    )
    .filter(Boolean)
    .join('\n\n')
    .slice(0, TEXT_MAX);
}
function orderText(order) {
  return join([
    line(order?.text, 300),
    ...list(order?.product_items)
      .slice(0, MAX_ROWS)
      .map(i => {
        const id = line(i?.product_retailer_id, 80);
        const price = Number.isFinite(Number(i?.item_price)) ? line(`${i.item_price} ${i.currency || ''}`, 30) : '';
        return id ? `${Number(i.quantity) || 1} × ${id}${price ? ` · ${price}` : ''}` : '';
      }),
  ]);
}
function formText(reply) {
  let answers;
  try {
    answers = JSON.parse(reply?.response_json);
  } catch {
    return '';
  }
  if (!answers || typeof answers !== 'object') return '';
  return join(
    Object.entries(answers)
      .filter(([key]) => key !== 'flow_token')
      .slice(0, MAX_ROWS)
      .map(([key, value]) => {
        const answer = Array.isArray(value) ? value.map(v => line(v, 80)).join(', ') : line(value);
        return answer ? `${line(key, 60).replace(/_/g, ' ')}: ${answer}` : '';
      }),
  );
}

/** Nothing readable arrived. `type` is Meta's own label, kept short for the export. */
const unsupported = type => ({
  shared: 'unsupported',
  text: `[Message content not provided by Meta: ${line(type, 40).replace(/[^a-z0-9_ ]/gi, '') || 'unknown type'}]`,
});

/** A WhatsApp message that is not text, a button or a file: { shared, text }, or null when there is nothing to show. */
export function whatsappShared(m) {
  const type = m?.type;
  const read = {
    location: ['location', () => locationText(m.location)],
    contacts: ['contact', () => contactText(m.contacts)],
    order: ['order', () => orderText(m.order)],
    interactive: ['form', () => formText(m.interactive?.nfm_reply)],
  };
  const [shared, toText] = Object.hasOwn(read, type) ? read[type] : [];
  const text = toText?.();
  if (text) return { shared, text };
  const label = type === 'unsupported' ? m.unsupported?.type : type;
  return NOT_A_MESSAGE.includes(label) ? null : unsupported(label);
}

/** An Instagram attachment that is not a file: a shared post, reel or story, as its title and link. */
export function instagramShared(attachment) {
  const url = link(attachment?.payload?.url);
  return url ? { shared: 'link', text: join([line(attachment.payload.title), url]) } : unsupported(attachment?.type);
}

const LABEL = {
  location: 'location shared by the customer',
  contact: 'contact card shared by the customer',
  order: 'catalog items the customer selected',
  form: 'form the customer filled in',
  link: 'Instagram post, reel or story shared by the customer; you cannot open it',
};
/** How it reads in Layla's history. */
export const sharedLine = (shared, text) =>
  LABEL[shared] ? `[${LABEL[shared]}: ${line(text, TEXT_MAX)}]` : '[a message whose content did not come through]';
