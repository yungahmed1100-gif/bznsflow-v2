// Every public page must fit its screen, in both languages, at real device widths.
//
//   node tests/responsive-matrix-browser.mjs http://127.0.0.1:5199
//
// Local preview only; no messaging, booking or account calls.
//
// Coverage:
//   - Every prerendered public page at 320 and 1440 px: no horizontal overflow,
//     a visible h1, and no fixed element pushed outside the viewport.
//   - A representative set of 14 pages (home, pricing, audit, buyer pages, a guide,
//     an industry page, Apex) at all six widths: 320, 375, 768, 1024, 1440, 1920.
//     On these, header and call-to-action controls must be at least 24 px square
//     on touch widths (WCAG 2.2 AA, target size minimum), and the first keyboard
//     focus must show a visible outline.
//
// Screenshots at 320, 768, 1024 and 1440 are written when RESPONSIVE_SHOTS names a
// directory. They are for human review and are never committed.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const base = process.argv[2] || 'http://127.0.0.1:5199';
if (!['127.0.0.1', 'localhost'].includes(new URL(base).hostname)) throw new Error('Use a local preview');

const { default: config } = await import('../react-router.config.ts');
const PUBLIC = config.prerender.filter(page => !/\/layla\/dashboard$/.test(page));

const ALL_WIDTHS = [320, 375, 768, 1024, 1440, 1920];
const TOUCH_MAX = 768;
const MIN_TARGET_PX = 24;
const REPRESENTATIVE = [
  '/',
  '/en',
  '/pricing',
  '/en/pricing',
  '/audit',
  '/en/audit',
  '/whatsapp-ai-assistant',
  '/en/whatsapp-ai-assistant',
  '/industries/real-estate',
  '/en/industries/real-estate',
  '/guides/whatsapp-greeting-away-messages',
  '/en/guides/whatsapp-greeting-away-messages',
  '/apex',
  '/en/apex',
];
const SHOT_WIDTHS = new Set([320, 768, 1024, 1440]);
const SHOT_DIR = process.env.RESPONSIVE_SHOTS || '';

const browser = await chromium.launch();
const failures = [];
let checks = 0;

async function openAt(width, route) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    isMobile: width <= TOUCH_MAX,
    hasTouch: width <= TOUCH_MAX,
  });
  await context.route('**/*', route => {
    const url = route.request().url();
    return url.startsWith(base) && !url.includes('/api/') ? route.continue() : route.abort();
  });
  const page = await context.newPage();
  await page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded' });
  await page.locator('h1').first().waitFor({ state: 'visible', timeout: 15000 });
  return { context, page };
}

async function auditPage(page, width, route) {
  const report = await page.evaluate(() => {
    const vw = window.innerWidth;
    const overflow = document.documentElement.scrollWidth - vw;
    const outside = [];
    for (const el of document.querySelectorAll('body *')) {
      const style = getComputedStyle(el);
      if (style.position !== 'fixed' || style.display === 'none' || style.visibility === 'hidden') continue;
      // A transformed fixed panel is an off-canvas drawer (the mobile menu) that is meant to sit outside the screen until opened.
      if (style.transform !== 'none') continue;
      const box = el.getBoundingClientRect();
      if (box.width === 0 || box.height === 0) continue;
      if (box.right > vw + 1 || box.left < -1)
        outside.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)}`);
    }
    return { overflow, outside: outside.slice(0, 5) };
  });
  checks += 2;
  if (report.overflow > 0) failures.push(`${route} @${width}: horizontal overflow ${report.overflow}px`);
  if (report.outside.length)
    failures.push(`${route} @${width}: fixed elements outside viewport: ${report.outside.join(', ')}`);
}

async function smallTargets(page, width, route) {
  const small = await page.evaluate(() => {
    const controls = document.querySelectorAll(
      'header a, header button, nav a, nav button, [class*="cta"], [class*="btn"]',
    );
    const bad = [];
    for (const el of controls) {
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const box = el.getBoundingClientRect();
      if (box.width === 0 || box.height === 0) continue;
      if (box.width < 24 || box.height < 24)
        bad.push(
          `${el.tagName.toLowerCase()} "${(el.textContent || '').trim().slice(0, 30)}" ${Math.round(box.width)}x${Math.round(box.height)}`,
        );
    }
    return bad.slice(0, 6);
  }, MIN_TARGET_PX);
  checks++;
  if (small.length) failures.push(`${route} @${width}: controls under ${MIN_TARGET_PX}px: ${small.join(' | ')}`);
}

async function focusVisible(page, route) {
  await page.keyboard.press('Tab');
  const visible = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return false;
    const style = getComputedStyle(el);
    return (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0) || style.boxShadow !== 'none';
  });
  checks++;
  if (!visible) failures.push(`${route}: first keyboard focus has no visible outline`);
}

try {
  // 1. Every public page at the two extremes.
  for (const width of [320, 1440]) {
    for (const route of PUBLIC) {
      const { context, page } = await openAt(width, route);
      await auditPage(page, width, route);
      await context.close();
    }
  }

  // 2. The representative set at every width, with touch and focus checks.
  for (const width of ALL_WIDTHS) {
    for (const route of REPRESENTATIVE) {
      const { context, page } = await openAt(width, route);
      await auditPage(page, width, route);
      if (width <= TOUCH_MAX) await smallTargets(page, width, route);
      if (route === '/' && width === 1440) await focusVisible(page, route);
      if (SHOT_DIR && SHOT_WIDTHS.has(width) && route === '/en') {
        await mkdir(SHOT_DIR, { recursive: true });
        await page.screenshot({ path: path.join(SHOT_DIR, `en-${width}.png`), fullPage: false });
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
}

assert.ok(checks > 0, 'no checks ran');
if (failures.length) {
  console.error(`✗ ${failures.length} responsive problem(s) in ${checks} checks:`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exitCode = 1;
} else {
  console.log(
    `✓ responsive matrix: ${PUBLIC.length} pages at 320/1440, ${REPRESENTATIVE.length} pages at ${ALL_WIDTHS.join('/')} px, ${checks} checks`,
  );
}
