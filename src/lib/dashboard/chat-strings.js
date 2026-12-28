// Chat wording the main dashboard copy spreads in: shared items, chats from an earlier connection,
// and the follow-up message after WhatsApp's 24-hour window.
export const CHAT_STRINGS = {
  en: {
    earlierChat: 'Earlier connection',
    earlierChatHelp: 'This chat belongs to a number or account that is no longer connected.',
    earlierChatComposer:
      'You can read this chat, but not reply from it. New messages arrive in the connected number’s chat.',
    emptyChat:
      'No messages are saved for this chat. Until 28 December 2026 BznsFlow deleted messages after 30 days. New messages now stay.',
    followupSend: 'Send follow-up',
    followupSent: 'Follow-up accepted for sending. When the customer replies, you can write freely for 24 hours.',
    followupFee: 'Meta may charge your WhatsApp account for this message.',
    followupSetup: 'Set up follow-up message',
    followupSetupHelp:
      'Set this up once: we submit a short “continue our conversation” message to Meta. After approval you can send it here in one tap.',
    followupPending: 'Meta is reviewing the follow-up message. This can take up to 24 hours.',
    followupRejected:
      'Meta did not approve the follow-up message. Open WhatsApp Manager to see why, or send another template.',
    followupCheck: 'Check approval',
    shared_location: 'Location',
    shared_contact: 'Contact card',
    shared_order: 'Order from catalog',
    shared_form: 'Form answers',
    shared_link: 'Shared post',
    shared_unsupported: 'Not received',
    sharedUnsupportedHelp:
      'Meta told us a message arrived but didn’t send its content. If this number is also on your WhatsApp Business phone app, open it there. Otherwise ask the customer to send it again.',
    sharedLegacyHelp:
      'BznsFlow didn’t save what this message contained. If this number is also on your phone app, open it there. Otherwise ask the customer to send it again.',
  },
  ar: {
    earlierChat: 'اتصال سابق',
    earlierChatHelp: 'هذه المحادثة تخص رقماً أو حساباً لم يعد متصلاً.',
    earlierChatComposer: 'يمكنك قراءة هذه المحادثة لكن لا يمكنك الرد منها. تصل الرسائل الجديدة في محادثة الرقم المتصل.',
    emptyChat:
      'لا توجد رسائل محفوظة لهذه المحادثة. حتى 28 ديسمبر 2026 كان BznsFlow يحذف الرسائل بعد 30 يوماً. الرسائل الجديدة تبقى الآن.',
    followupSend: 'إرسال متابعة',
    followupSent: 'قُبلت رسالة المتابعة للإرسال. عندما يرد العميل يمكنك الكتابة بحرية لمدة 24 ساعة.',
    followupFee: 'قد تحاسب Meta حساب واتساب الخاص بك على هذه الرسالة.',
    followupSetup: 'إعداد رسالة المتابعة',
    followupSetupHelp:
      'تُعدّ مرة واحدة: نرسل إلى Meta رسالة قصيرة لمتابعة المحادثة، وبعد اعتمادها ترسلها من هنا بضغطة واحدة.',
    followupPending: 'تراجع Meta رسالة المتابعة. قد يستغرق ذلك حتى 24 ساعة.',
    followupRejected: 'لم تعتمد Meta رسالة المتابعة. افتح مدير واتساب لمعرفة السبب، أو أرسل قالباً آخر.',
    followupCheck: 'التحقق من الاعتماد',
    shared_location: 'موقع',
    shared_contact: 'بطاقة جهة اتصال',
    shared_order: 'طلب من الكتالوج',
    shared_form: 'إجابات النموذج',
    shared_link: 'منشور تمت مشاركته',
    shared_unsupported: 'لم يصل المحتوى',
    sharedUnsupportedHelp:
      'أبلغتنا ميتا بوصول رسالة لكنها لم ترسل محتواها. إذا كان الرقم مفعّلاً أيضاً في تطبيق واتساب للأعمال على هاتفك فافتحها هناك، وإلا فاطلب من العميل إرسالها مجدداً.',
    sharedLegacyHelp:
      'لم يحفظ BznsFlow محتوى هذه الرسالة. إذا كان الرقم مفعّلاً أيضاً في تطبيق هاتفك فافتحها هناك، وإلا فاطلب من العميل إرسالها مجدداً.',
  },
};
export const CHAT_REASONS = {
  en: {
    business_name_required: 'Add your business name first, then set up the follow-up message.',
    delete_incomplete: 'This chat is very long and was only partly deleted. Press delete again to finish.',
  },
  ar: {
    business_name_required: 'أضف اسم نشاطك أولاً، ثم أعدّ رسالة المتابعة.',
    delete_incomplete: 'هذه المحادثة طويلة جداً وحُذف جزء منها فقط. اضغط حذف مرة أخرى لإكمال الحذف.',
  },
};
