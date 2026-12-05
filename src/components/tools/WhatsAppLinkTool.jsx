import { useEffect, useId, useMemo, useState } from 'react';
import { trackEvent } from '../../lib/analytics';
import { buttonSnippet, digits, fullNumber, waMeLink } from '../../lib/wa-me';
import '../../styles/tool.css';

// The free WhatsApp link generator on /whatsapp-link-generator. Everything runs in the
// visitor's browser: the number and message are never sent to BznsFlow, and analytics
// events carry no number or text. Link format from WhatsApp's own click-to-chat FAQ:
// https://wa.me/<full number in international format, digits only>?text=<URL-encoded>.

const COUNTRIES = [
  { code: '968', ar: 'عُمان', en: 'Oman' },
  { code: '971', ar: 'الإمارات', en: 'UAE' },
  { code: '966', ar: 'السعودية', en: 'Saudi Arabia' },
  { code: '974', ar: 'قطر', en: 'Qatar' },
  { code: '973', ar: 'البحرين', en: 'Bahrain' },
  { code: '965', ar: 'الكويت', en: 'Kuwait' },
  { code: '20', ar: 'مصر', en: 'Egypt' },
  { code: '', ar: 'دولة أخرى', en: 'Another country' },
];

const COPY = {
  ar: {
    title: 'أنشئ رابطك',
    country: 'الدولة',
    code: 'رمز الدولة',
    number: 'رقم واتساب',
    numberHint: 'بدون رمز الدولة. مثال: 9123 4567',
    message: 'رسالة جاهزة (اختياري)',
    messageHint: 'تظهر في خانة الكتابة عند العميل، ويرسلها هو بنفسه.',
    messagePlaceholder: 'مرحباً، أريد الاستفسار عن خدماتكم.',
    invalid: 'اكتب رقماً صحيحاً: من 8 إلى 15 رقماً مع رمز الدولة.',
    link: 'رابط واتساب',
    copy: 'نسخ',
    copied: 'تم النسخ',
    open: 'جرّب الرابط',
    qr: 'رمز QR',
    qrAlt: 'رمز QR يفتح محادثة واتساب مع الرقم الذي أدخلته',
    download: 'تنزيل PNG',
    button: 'كود زر واتساب لموقعك',
    buttonLabel: 'تواصل معنا على واتساب',
    privacy: 'يُنشأ الرابط في متصفحك. لا نحفظ رقمك ولا رسالتك.',
  },
  en: {
    title: 'Create your link',
    country: 'Country',
    code: 'Country code',
    number: 'WhatsApp number',
    numberHint: 'Without the country code. Example: 9123 4567',
    message: 'Pre-filled message (optional)',
    messageHint: 'It appears in the customer’s text box; they send it themselves.',
    messagePlaceholder: 'Hi, I would like to ask about your services.',
    invalid: 'Enter a valid number: 8 to 15 digits including the country code.',
    link: 'WhatsApp link',
    copy: 'Copy',
    copied: 'Copied',
    open: 'Test the link',
    qr: 'QR code',
    qrAlt: 'QR code that opens a WhatsApp chat with the number you entered',
    download: 'Download PNG',
    button: 'WhatsApp button code for your website',
    buttonLabel: 'Chat with us on WhatsApp',
    privacy: 'The link is made in your browser. We do not store your number or message.',
  },
};

function useCopy() {
  const [copied, setCopied] = useState('');
  const copy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      trackEvent('ToolCopy', { tool: 'whatsapp-link', item: key });
      setTimeout(() => setCopied(current => (current === key ? '' : current)), 2000);
    } catch {
      setCopied('');
    }
  };
  return [copied, copy];
}

/** The QR modules for a link, computed after hydration (the library loads on demand). */
function useQr(link) {
  const [modules, setModules] = useState(null);
  useEffect(() => {
    if (!link) return setModules(null);
    let live = true;
    import('qrcode-generator').then(({ default: qrcode }) => {
      if (!live) return;
      const qr = qrcode(0, 'M');
      qr.addData(link, 'Byte');
      qr.make();
      const size = qr.getModuleCount();
      setModules(Array.from({ length: size }, (_, r) => Array.from({ length: size }, (_, c) => qr.isDark(r, c))));
    });
    return () => {
      live = false;
    };
  }, [link]);
  return modules;
}

const QUIET = 4;

function QrSvg({ modules, label }) {
  const size = modules.length + QUIET * 2;
  const path = modules
    .flatMap((row, r) => row.map((dark, c) => (dark ? `M${c + QUIET} ${r + QUIET}h1v1h-1z` : '')))
    .join('');
  return (
    <svg className="tool-qr" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} shapeRendering="crispEdges">
      <rect width={size} height={size} fill="#fff" />
      <path d={path} fill="#111" />
    </svg>
  );
}

function downloadPng(modules, number) {
  const scale = 12;
  const size = (modules.length + QUIET * 2) * scale;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#111';
  modules.forEach((row, r) =>
    row.forEach((dark, c) => dark && ctx.fillRect((c + QUIET) * scale, (r + QUIET) * scale, scale, scale)),
  );
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = `whatsapp-qr-${number}.png`;
  a.click();
  trackEvent('ToolDownload', { tool: 'whatsapp-link', item: 'qr' });
}

/** @param {{ lang?: 'ar'|'en' }} props */
export default function WhatsAppLinkTool({ lang = 'ar' }) {
  const t = COPY[lang];
  const id = useId();
  const [country, setCountry] = useState('968');
  const [otherCode, setOtherCode] = useState('');
  const [local, setLocal] = useState('');
  const [message, setMessage] = useState('');
  const [copied, copy] = useCopy();

  const code = country || otherCode;
  const number = fullNumber(code, local);
  const link = number ? waMeLink(number, message) : '';
  const snippet = useMemo(() => (link ? buttonSnippet(link, t.buttonLabel) : ''), [link, t.buttonLabel]);
  const modules = useQr(link);
  const showInvalid = digits(local).length > 3 && !number;

  return (
    <section className="tool" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="tool-title">
        {t.title}
      </h2>
      <form className="tool-form" onSubmit={event => event.preventDefault()}>
        <div className="tool-row">
          <label className="tool-field">
            <span>{t.country}</span>
            <select value={country} onChange={event => setCountry(event.target.value)}>
              {COUNTRIES.map(item => (
                <option key={item.en} value={item.code}>
                  {item[lang]}
                  {item.code ? ` (+${item.code})` : ''}
                </option>
              ))}
            </select>
          </label>
          {!country && (
            <label className="tool-field tool-field-code">
              <span>{t.code}</span>
              <input
                inputMode="numeric"
                dir="ltr"
                value={otherCode}
                onChange={event => setOtherCode(event.target.value)}
                placeholder="44"
                maxLength={4}
              />
            </label>
          )}
          <label className="tool-field tool-field-grow">
            <span>{t.number}</span>
            <input
              type="tel"
              inputMode="tel"
              dir="ltr"
              autoComplete="tel-national"
              value={local}
              onChange={event => setLocal(event.target.value)}
              aria-describedby={`${id}-hint`}
              aria-invalid={showInvalid || undefined}
            />
            <small id={`${id}-hint`}>{showInvalid ? t.invalid : t.numberHint}</small>
          </label>
        </div>
        <label className="tool-field">
          <span>{t.message}</span>
          <textarea
            rows={3}
            value={message}
            onChange={event => setMessage(event.target.value)}
            placeholder={t.messagePlaceholder}
            maxLength={1000}
          />
          <small>{t.messageHint}</small>
        </label>
      </form>

      <div className="tool-out" aria-live="polite">
        {link && (
          <>
            <div className="tool-result">
              <p className="tool-label">{t.link}</p>
              {/* Shown readable; copied, opened and encoded in the QR as the URL-encoded link. */}
              <p className="tool-link" dir="ltr">
                {`https://wa.me/${number}${message.trim() ? `?text=${message.trim()}` : ''}`}
              </p>
              <div className="tool-actions">
                <button type="button" className="btn btn-primary" onClick={() => copy('link', link)}>
                  {copied === 'link' ? t.copied : t.copy}
                </button>
                <a className="btn btn-ghost" href={link} target="_blank" rel="noopener noreferrer">
                  {t.open}
                </a>
              </div>
            </div>
            <div className="tool-result tool-result-qr">
              <p className="tool-label">{t.qr}</p>
              {modules && <QrSvg modules={modules} label={t.qrAlt} />}
              <button
                type="button"
                className="btn btn-ghost"
                disabled={!modules}
                onClick={() => downloadPng(modules, number)}
              >
                {t.download}
              </button>
            </div>
            <div className="tool-result">
              <p className="tool-label">{t.button}</p>
              <pre className="tool-code" dir="ltr">
                <code>{snippet}</code>
              </pre>
              <div className="tool-actions">
                <button type="button" className="btn btn-ghost" onClick={() => copy('button', snippet)}>
                  {copied === 'button' ? t.copied : t.copy}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      <p className="tool-privacy">{t.privacy}</p>
    </section>
  );
}
