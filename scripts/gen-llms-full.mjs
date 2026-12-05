#!/usr/bin/env node
/**
 * Writes public/llms-full.txt: the full text of the buyer-intent pages as
 * Markdown, English then Arabic, for AI assistants and answer engines that read
 * llms.txt-style files. Generated from the same content modules the pages render,
 * so the two cannot disagree. Runs in prebuild; `public/llms.txt` stays the short,
 * hand-written index.
 */
import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEO_CONTENT_PAGES } from '../src/content/seo-pages/index.js';
import { DEFINITION, TESTIMONIALS, TESTIMONIAL_ORDER } from '../src/content/seo-pages/shared.js';
import { SITE, urlFor } from '../src/routes-manifest.js';

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../public/llms-full.txt');

const linkUrl = (link, lang) => link.href || urlFor(link.path, lang);
const table = ({ head, rows }) =>
  [`| ${head.join(' | ')} |`, `|${head.map(() => ' --- ').join('|')}|`, ...rows.map(r => `| ${r.join(' | ')} |`)].join(
    '\n',
  );

function pageMarkdown(page, lang) {
  const doc = page[lang];
  const out = [`## ${doc.h1}`, '', `URL: ${urlFor(page.path, lang)} · ${doc.updated}`, '', doc.lead, ''];
  if (doc.facts) out.push(...doc.facts.map(f => `- ${f}`), '');
  if (doc.prices)
    out.push(...doc.prices.map(p => `- **${p.name}:** ${p.price} (${p.alt}). ${p.points.join('; ')}.`), '');
  for (const section of doc.sections) {
    out.push(`### ${section.h}`, '');
    if (section.p) out.push(...section.p.flatMap(t => [t, '']));
    if (section.list) out.push(...section.list.map((t, i) => `${i + 1}. ${t}`), '');
    if (section.table) out.push(table(section.table), '');
    if (section.p2) out.push(...section.p2.flatMap(t => [t, '']));
    if (section.links?.length) out.push(section.links.map(l => `[${l.label}](${linkUrl(l, lang)})`).join(' · '), '');
  }
  if (page.quote) {
    const q = TESTIMONIALS[page.quote];
    out.push(`> ${q[lang] || q.en}`, `> — ${q.name[lang]}`, '');
  }
  if (doc.faq?.length) {
    out.push(lang === 'ar' ? '### أسئلة شائعة' : '### Frequently asked questions', '');
    for (const { q, a } of doc.faq) out.push(`**${q}**`, a, '');
  }
  return out.join('\n');
}

const pages = Object.values(SEO_CONTENT_PAGES);
const quotes = lang =>
  TESTIMONIAL_ORDER.map(id => {
    const q = TESTIMONIALS[id];
    return `> ${q[lang] || q.en}\n> — ${q.name[lang]}`;
  }).join('\n\n');

const text = `# BznsFlow — full text

> ${DEFINITION.en}

Site: ${SITE} · Short index: ${SITE}/llms.txt · Arabic is the primary language (no URL prefix); English is under /en.
Prices are in Omani rials (OMR). Quotes are published word for word with each client's approval (30 August 2026).

# English

${pages.map(p => pageMarkdown(p, 'en')).join('\n---\n\n')}
---

## Client quotes

${quotes('en')}

# العربية

> ${DEFINITION.ar}

${pages.map(p => pageMarkdown(p, 'ar')).join('\n---\n\n')}
---

## آراء العملاء

${quotes('ar')}
`;

writeFileSync(OUT, text);
console.log(`[gen-llms-full] wrote ${pages.length} pages × 2 languages → public/llms-full.txt (${text.length} chars)`);
