import { getStrings } from '../i18n/index.js';
import { AUDIT_SLOT_MIN } from '../../config/audit.js';
import { SEO_META } from '../content/seo-meta.generated.js';
import { HOME_SEO, buildSchemas, buildBusinessPageSchema, buildSimplePageSchema } from './schemas.js';

// One route-owned source for static HTML and client navigation metadata.
//
// Root renders this on every page, so it must stay light: titles and
// descriptions of the content pages come from the generated SEO_META
// (scripts/gen-seo-meta.mjs), never from the page text itself. Buyer-intent
// pages (src/content/seo-pages) render their own JSON-LD in the page body.

const BUSINESS_PAGE_PATHS = ['/contact', '/services', '/support'];

const PAGE_COPY = {
  '/audit': {
    ar: {
      title: 'احجز التدقيق المجاني لنشاطك — BznsFlow',
      description: `اختر موعداً لمدة ${AUDIT_SLOT_MIN} دقيقة مع أحمد لمراجعة نشاطك وما يحدث لاستفسارات عملائك على واتساب وإنستغرام، واعرف ما يناسبك. مجاناً ودون التزام.`,
      crumb: 'التدقيق المجاني',
    },
    en: {
      title: 'Book your free business audit — BznsFlow',
      description: `Pick a ${AUDIT_SLOT_MIN}-minute time with Ahmed to review your business and what happens to your WhatsApp and Instagram inquiries, and what would fit. Free, no commitment.`,
      crumb: 'Free audit',
    },
  },
  '/apex': {
    ar: {
      title: 'اطلب أبيكس — حلول مخصّصة للشركات — BznsFlow',
      description:
        'وكلاء نبنيهم للمهام التي تحدّدها شركتك: الربط مع Odoo وأنظمة ERP، وتوزيع العمل بين الفروع، ووكلاء لمهام مخصّصة. سعر مخصّص بعد دراسة الاحتياج.',
      crumb: 'أبيكس',
    },
    en: {
      title: 'Request Apex — custom enterprise solutions — BznsFlow',
      description:
        'Agents built for the functions your company names: Odoo and ERP connection, branch and team routing, custom agent workflows. Custom quote after scoping.',
      crumb: 'Apex',
    },
  },
  '/playbook': {
    ar: {
      title: 'دليل تشغيل مجاني للأعمال الصغيرة والمتوسطة — BznsFlow',
      description:
        'دليل مجاني يشرح ثلاثة أشياء تضع سقفاً لنموّ نشاطك، والبنية التي تعالجها: استقبال يجيب من معلوماتك المعتمدة، ومكان واحد لكل عميل، وتقارير واضحة.',
      crumb: 'دليل التشغيل',
    },
    en: {
      title: 'Free SME operating playbook — BznsFlow',
      description:
        'A free playbook on three things that quietly cap your growth, and the fix: a front office that answers from approved facts, one customer record, clear reports.',
      crumb: 'Playbook',
    },
  },
};

export function routeSeo(pathname) {
  const lang = /^\/en(?:\/|$)/.test(pathname) ? 'en' : 'ar';
  const path = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  const base = { lang, path };
  if (path === '/') return { ...base, ...HOME_SEO[lang], jsonLd: buildSchemas(getStrings(lang), lang) };

  const meta = SEO_META[path]?.[lang];
  if (meta && BUSINESS_PAGE_PATHS.includes(path))
    return {
      ...base,
      title: meta.title,
      description: meta.description,
      jsonLd: buildBusinessPageSchema(meta, path, lang, meta.updatedIso),
    };
  if (meta) return { ...base, title: meta.title, description: meta.description };

  const copy = PAGE_COPY[path]?.[lang];
  if (copy)
    return {
      ...base,
      title: copy.title,
      description: copy.description,
      jsonLd: buildSimplePageSchema({ ...copy, path, lang }),
    };

  if (path === '/mcp')
    return {
      ...base,
      title: `${lang === 'ar' ? 'اتصالات الذكاء الاصطناعي' : 'AI Connections'} | BznsFlow`,
      description: 'Connect your AI assistant to your BznsFlow account',
      noindex: true,
    };
  // prettier-ignore
  if (path === '/signin') return { ...base, title: getStrings(lang).auth_seo_title, description: getStrings(lang).auth_seo_desc, noindex: true };
  return {
    ...base,
    title: `${path.startsWith('/owner') ? (lang === 'ar' ? 'لوحة الإدارة' : 'Admin dashboard') : 'Layla'} | BznsFlow`,
    description: 'Private BznsFlow workspace',
    noindex: true,
  };
}
