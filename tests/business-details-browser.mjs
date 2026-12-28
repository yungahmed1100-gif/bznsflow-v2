// Settings › Business details in a real browser against the real-logic demo, with a full document as a real owner has.
// Guards 2026-12-29: the document was drawn over the alert setting, and typing was lost to a refresh or a tab change.
// Usage: npm run build && node tests/business-details-browser.mjs
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { bznsTemplate } from '../config/bzns-templates.js';
import { overlaps } from './helpers/overlap-probe.mjs';

const DEMOS = [
  { port: 5371, flags: [], days: 'unsold', saved: 60 },
  { port: 5372, flags: ['--pack=fitness'], days: 'absent', saved: 14 },
];
const SIZES = [
  [1440, 900],
  [1043, 676],
  [768, 1024],
  [375, 740],
  [320, 568],
];
// Every hint answered, so the document can be published.
const DOCUMENT = bznsTemplate('technology', 'en')
  .split('\n')
  .map(line =>
    /^name:/.test(line)
      ? 'name: Noor'
      : line.includes('[')
        ? 'We serve customers across Muscat, +968 9000 0000.'
        : line,
  )
  .join('\n');

let count = 0;
const eq = (actual, expected, message) => {
  assert.deepEqual(actual, expected, message);
  count++;
};

async function start({ port, flags }) {
  const child = spawn(process.execPath, ['scripts/hasib-demo.mjs', String(port), ...flags], {
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  await new Promise((resolve, reject) => {
    child.stdout.on('data', chunk => String(chunk).includes('Hasib demo') && resolve());
    child.on('exit', code => reject(new Error(`demo on ${port} exited with ${code}`)));
  });
  return child;
}

/** Writes, leaves, returns, saves, publishes: nothing typed is ever lost and each state is named. */
async function ownerFlow(browser, { port, days, saved }) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const problems = [];
  page.on('pageerror', e => problems.push(e.message));
  await page.goto(`http://127.0.0.1:${port}/en/layla/dashboard?tab=settings&view=business`);
  const doc = page.locator('.bzns-field textarea'),
    state = page.locator('.bzns-head .layla-saved'),
    alert = page.locator('.hb-alert-days'),
    number = alert.getByRole('spinbutton');
  await page.getByRole('combobox', { name: 'Your sector' }).selectOption({ index: 1 });
  await page.getByRole('button', { name: 'Use this template' }).click();
  await doc.fill(DOCUMENT);
  await state.getByText('Changes not saved yet').waitFor();
  count++;

  const tabs = page.locator('.ld-section-tabs');
  await tabs.getByRole('link', { name: 'Team' }).click();
  await doc.waitFor({ state: 'detached' });
  await tabs.getByRole('link', { name: 'Business details' }).click();
  await doc.waitFor();
  eq(await doc.inputValue(), DOCUMENT, `${days}: unsaved text survives a visit to another page`);

  await number.waitFor();
  eq(await number.inputValue(), String(saved), `${days}: the saved number is shown`);
  await number.fill('75');
  // Saving the document re-reads the settings, as the minute refresh does.
  const refreshed = page.waitForResponse(r => r.url().includes('surface=hasib') && r.request().method() === 'GET');
  await page.getByRole('button', { name: 'Save draft' }).click();
  await page.getByText('Draft saved.').waitFor();
  await refreshed;
  await page.waitForTimeout(300);
  eq(await number.inputValue(), '75', `${days}: a refresh keeps the number being typed`);
  await state.getByText('Not published yet').waitFor();
  await alert.getByRole('button', { name: 'Save' }).click();
  await alert.getByText('Alert setting saved').waitFor();
  count += 2;

  await page.getByRole('radio', { name: /Helpful & sweet/ }).check();
  eq(/^tone: sweet/m.test(await doc.inputValue()), true, `${days}: the style is written into the document`);
  await page.getByRole('tab', { name: 'Preview' }).click();
  await page.locator('.bzns-preview').waitFor();
  await page.getByRole('tab', { name: 'Write' }).click();
  eq(await page.locator('.layla-notice--problem').count(), 0, `${days}: a complete document has nothing to fix`);
  await page.getByLabel('I checked these business details').check();
  await page.getByRole('button', { name: 'Publish and continue' }).click();
  await page.getByText('Published. Layla now answers from this version.').waitFor();
  await state.getByText('Layla is answering from this version').waitFor();
  count += 2;

  await page.reload();
  await number.waitFor();
  eq(await number.inputValue(), '75', `${days}: the alert days were saved`);
  eq(/^tone: sweet/m.test(await doc.inputValue()), true, `${days}: the published document is what loads`);
  await doc.fill(`${await doc.inputValue()}\n\nWe also deliver outside Muscat.`);
  await page.getByRole('button', { name: 'Save draft' }).click();
  await state.getByText('Changes not published yet').waitFor();
  count++;
  eq(problems, [], `${days}: no page errors`);
  await context.close();
}

/** BznsBrain edits the same document: a tab change keeps the words, and Publish ships the ones on screen. */
async function brainFlow(browser, { port, days }) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:${port}/en/layla/dashboard?tab=settings&view=brain`);
  const doc = page.locator('.brain-bzns-field textarea'),
    LINE = 'Free parking behind the building.';
  await doc.waitFor();
  const text = `${await doc.inputValue()}\n${LINE}`;
  await doc.fill(text);
  await page.getByRole('tab', { name: /Catalog/ }).click();
  await doc.waitFor({ state: 'detached' });
  await page.getByRole('tab', { name: /bzns/ }).click();
  await doc.waitFor();
  eq(await doc.inputValue(), text, `${days}: BznsBrain keeps unsaved words through the Catalog tab`);
  await page.locator('.brain-head').getByRole('button', { name: 'Publish' }).click();
  await page.locator('.brain-note').first().waitFor();
  const { bzns } = await page.evaluate(() => fetch('/api/layla-meta?surface=customer').then(r => r.json()));
  eq(
    [bzns.markdown.includes(LINE), bzns.unpublishedChanges],
    [true, false],
    `${days}: Publish ships the text on screen`,
  );
  await context.close();
}

/** The dashboard re-reads settings every minute; a rule being edited stays as typed. */
async function rulesFlow(browser, { port, days }) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.clock.install();
  await page.goto(`http://127.0.0.1:${port}/en/layla/dashboard?tab=settings&view=rules`);
  const rule = page.getByRole('checkbox', { name: 'Rule is on' }).first();
  await rule.waitFor();
  const before = await rule.isChecked();
  await rule.click();
  const refreshed = page.waitForResponse(r => r.url().includes('surface=hasib') && r.request().method() === 'GET');
  await page.clock.runFor(61000);
  await refreshed;
  await page.clock.runFor(1000);
  eq(await rule.isChecked(), !before, `${days}: the minute refresh leaves an edited rule alone`);
  await context.close();
}

async function layout(browser, { port, days }, lang, [width, height]) {
  const tag = `${days} ${lang} ${width}×${height}`;
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:${port}${lang === 'en' ? '/en' : ''}/layla/dashboard?tab=settings&view=business`);
  await page.locator('.bzns-editor .bzns-side').waitFor();
  await page.locator('.hb-alert-days').waitFor();
  await page.evaluate(() => document.fonts.ready);
  eq(await page.evaluate(overlaps), [], `${tag}: nothing is drawn over anything else`);
  eq(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 0),
    true,
    `${tag}: no sideways scroll`,
  );
  const order = await page.evaluate(() => {
    const box = q => document.querySelector(q).getBoundingClientRect();
    return box('.hb-alert-days').top >= box('.layla-embedded .layla-workspace').bottom;
  });
  eq(order, true, `${tag}: the alert setting starts below the whole document`);
  if (height > 700) {
    const { violations } = await new AxeBuilder({ page }).include('.ld').analyze();
    eq(
      violations.filter(v => ['critical', 'serious'].includes(v.impact)).map(v => v.id),
      [],
      `${tag}: accessible`,
    );
  }
  await context.close();
}

const children = await Promise.all(DEMOS.map(start));
const browser = await chromium.launch();
try {
  await Promise.all(DEMOS.map(d => ownerFlow(browser, d)));
  await Promise.all(DEMOS.flatMap(d => [brainFlow(browser, d), rulesFlow(browser, d)]));
  for (const lang of ['en', 'ar'])
    for (const size of SIZES) await Promise.all(DEMOS.map(d => layout(browser, d, lang, size)));
} finally {
  await browser.close();
  children.forEach(child => {
    child.removeAllListeners('exit');
    child.kill();
  });
}
console.log(`business details browser: ${count} assertions passed`);
