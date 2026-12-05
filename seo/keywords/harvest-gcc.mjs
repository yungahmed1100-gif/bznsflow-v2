// Oman/GCC, Arabic-first autocomplete harvest (2026-12-05). Same source as
// harvest.mjs; seeds match what BznsFlow sells (WhatsApp/Instagram inquiries).
// Output: gcc-suggestions.json, gcc-keywords.txt. Usage: node seo/keywords/harvest-gcc.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const DELAY_MS = 150;
const RUNS = [
  {
    hl: 'ar',
    gl: 'om',
    seeds: [
      'واتساب للاعمال',
      'رد الي واتساب',
      'شات بوت واتساب',
      'ربط واتساب بالذكاء الاصطناعي',
      'واتساب api',
      'ذكاء اصطناعي خدمة العملاء',
      'رد تلقائي انستقرام',
      'مساعد ذكي للرد على العملاء',
      'نظام ادارة العملاء',
      'تسويق عبر الواتساب',
      'برنامج رد آلي',
    ],
    modifiers: [
      '',
      'سعر',
      'كم سعر',
      'افضل',
      'مجاني',
      'كيف',
      'ما هو',
      'عمان',
      'مسقط',
      'السعودية',
      'للعقارات',
      'للعيادات',
      'للمتاجر',
      'للمطاعم',
      'للصالات الرياضية',
      'او',
      'مقابل',
    ],
  },
  {
    hl: 'en',
    gl: 'om',
    seeds: [
      'whatsapp chatbot',
      'whatsapp business api',
      'whatsapp ai',
      'ai customer service',
      'instagram dm automation',
      'whatsapp automation',
      'ai chatbot for business',
    ],
    modifiers: [
      '',
      'oman',
      'muscat',
      'gcc',
      'uae',
      'saudi',
      'arabic',
      'price',
      'cost',
      'best',
      'for real estate',
      'for clinics',
      'for small business',
      'vs',
      'free',
    ],
  },
];

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function suggest(q, hl, gl) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=${hl}&gl=${gl}&q=${encodeURIComponent(q)}`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) return [];
    const body = JSON.parse(new TextDecoder('utf-8').decode(await res.arrayBuffer()));
    return Array.isArray(body[1]) ? body[1] : [];
  } catch {
    return [];
  }
}

const out = {};
const all = new Set();
for (const { hl, gl, seeds, modifiers } of RUNS) {
  for (const seed of seeds) {
    const found = new Set();
    for (const m of modifiers) {
      const queries = m ? [`${seed} ${m}`, `${m} ${seed}`] : [seed];
      for (const q of queries) {
        for (const s of await suggest(q, hl, gl)) {
          found.add(s);
          all.add(s);
        }
        await sleep(DELAY_MS);
      }
    }
    out[`${hl}-${gl}:${seed}`] = [...found].sort();
    console.log(hl, seed, found.size);
  }
}
writeFileSync(join(HERE, 'gcc-suggestions.json'), JSON.stringify(out, null, 2));
writeFileSync(join(HERE, 'gcc-keywords.txt'), [...all].sort().join('\n') + '\n');
console.log('total', all.size);
