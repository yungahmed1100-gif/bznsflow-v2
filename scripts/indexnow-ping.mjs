#!/usr/bin/env node
/**
 * Tells IndexNow search engines (Bing, Yandex and others; Bing's index also
 * feeds ChatGPT search and Copilot) which public URLs changed. Run once after a
 * production deploy, never from the build:
 *
 *   node scripts/indexnow-ping.mjs                 every sitemap URL
 *   node scripts/indexnow-ping.mjs /pricing /about only these pages (both languages)
 *   node scripts/indexnow-ping.mjs --dry-run       print the request, send nothing
 *
 * Sends only this site's own public URLs. The key file is public/<key>.txt and
 * must already be live, because the engines fetch it to verify the request.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, LOCALES, PAGES, urlFor } from '../src/routes-manifest.js';

const PUBLIC = resolve(dirname(fileURLToPath(import.meta.url)), '../public');
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const KEY_FILE = /^[0-9a-f]{32}\.txt$/;

const keyFile = readdirSync(PUBLIC).find(name => KEY_FILE.test(name));
if (!keyFile) throw new Error('No IndexNow key file (32 hex characters + .txt) in public/.');
const key = readFileSync(resolve(PUBLIC, keyFile), 'utf8').trim();
if (`${key}.txt` !== keyFile) throw new Error(`${keyFile} must contain exactly its own name without .txt.`);

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const only = args.filter(arg => arg.startsWith('/'));
const known = new Set(PAGES.map(page => page.path));
const unknown = only.filter(path => !known.has(path));
if (unknown.length) throw new Error(`Not sitemap pages: ${unknown.join(', ')}`);

const paths = only.length ? only : PAGES.map(page => page.path);
const urlList = paths.flatMap(path => LOCALES.map(lang => urlFor(path, lang)));
const body = { host: new URL(SITE).host, key, keyLocation: `${SITE}/${keyFile}`, urlList };

if (dryRun) {
  console.log(JSON.stringify(body, null, 2));
  process.exit(0);
}

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});
// 200 = received, 202 = received and key validation pending. Anything else is a failure to report.
if (response.status !== 200 && response.status !== 202) {
  console.error(`[indexnow] ${response.status} ${response.statusText}: ${await response.text()}`);
  process.exit(1);
}
console.log(`[indexnow] ${response.status}: submitted ${urlList.length} URLs`);
