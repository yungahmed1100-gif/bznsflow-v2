// Pure helpers for the free WhatsApp link generator (src/components/tools/WhatsAppLinkTool.jsx).
// Link format from WhatsApp's click-to-chat FAQ: https://wa.me/<full international number,
// digits only>?text=<URL-encoded message>. Tested in tests/wa-me.test.mjs.

/** Digits only. */
export const digits = value => String(value ?? '').replace(/\D/g, '');

/**
 * The full international number, or '' when it cannot be a real one (8–15 digits).
 * Drops a leading 00 on the country code and trunk zeros on the local number, and
 * accepts a local number already typed with its country code.
 * @param {string} code @param {string} local @returns {string}
 */
export function fullNumber(code, local) {
  const country = digits(code).replace(/^00/, '');
  const rest = digits(local).replace(/^00/, '').replace(/^0+/, '');
  const number = country && rest.startsWith(country) && rest.length > 10 ? rest : country + rest;
  return /^\d{8,15}$/.test(number) ? number : '';
}

/** The wa.me click-to-chat link. @param {string} number @param {string} message @returns {string} */
export function waMeLink(number, message = '') {
  const text = message.trim();
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

const escapeHtml = value =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** A self-contained HTML link styled as a button. @param {string} link @param {string} label @returns {string} */
export function buttonSnippet(link, label) {
  return (
    `<a href="${escapeHtml(link)}" target="_blank" rel="noopener" ` +
    `style="display:inline-block;padding:12px 20px;background:#25D366;color:#073b1e;` +
    `font-weight:700;border-radius:8px;text-decoration:none;font-family:sans-serif">${escapeHtml(label)}</a>`
  );
}
