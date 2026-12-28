// The one message a business can send after WhatsApp's 24-hour window closes: an approved template that asks to
// continue the chat. The customer's reply (or a tap on the first button) opens a new 24 hours.
export const FOLLOWUP_TEMPLATE = 'chat_followup';
export const FOLLOWUP_LANGUAGES = Object.freeze(['ar', 'en']);
// The second button is WhatsApp's marketing opt-out title, which config/layla-optout.js already honours.
const WORDS = {
  ar: {
    body: name => `مرحباً، معكم ${name}. نودّ متابعة محادثتنا معكم. ردّوا على هذه الرسالة ويسعدنا خدمتكم.`,
    buttons: ['متابعة', 'إيقاف العروض'],
  },
  en: {
    body: name =>
      `Hello, this is ${name}. We would like to continue our conversation. Reply to this message and we will be glad to help.`,
    buttons: ['Continue', 'Stop promotions'],
  },
};
/** Meta's template creation fields for one language, or null without a usable business name. */
export function followupTemplate(language, businessName) {
  const words = WORDS[language];
  const name = String(businessName || '')
    .replace(/[\x00-\x1f\x7f{}*_~`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
  if (!words || !name) return null;
  return {
    name: FOLLOWUP_TEMPLATE,
    language,
    category: 'MARKETING',
    components: JSON.stringify([
      { type: 'BODY', text: words.body(name) },
      { type: 'BUTTONS', buttons: words.buttons.map(text => ({ type: 'QUICK_REPLY', text })) },
    ]),
  };
}
/** The approved follow-up for this chat's language, else the other language's. */
export const pickFollowup = (templates, language) => {
  const ready = (templates || []).filter(t => t.name === FOLLOWUP_TEMPLATE && t.sendable && !t.variables?.length);
  return ready.find(t => t.language.startsWith(language)) || ready[0] || null;
};
