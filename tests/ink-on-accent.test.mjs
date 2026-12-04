// Text on an accent fill (WhatsApp green, orange, green, yellow, blue, coral) must use
// --ink-on-accent, never --text-primary: the landing's dark theme turns --text-primary
// to paper, and paper on an accent fails contrast (found 2026-12-04 on the sticky
// WhatsApp button). This scans every stylesheet for a rule that sets both.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ACCENT_FILL = /background(?:-color)?:\s*var\(--(?:whatsapp|orange|green|yellow|accent-blue|red)\)/;
const THEMED_INK = /(?<![-\w])color:\s*var\(--text-primary\)/;

function stylesheets(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return stylesheets(path);
    return entry.name.endsWith('.css') ? [path] : [];
  });
}

test('text on an accent fill keeps its ink in both themes', () => {
  const offenders = [];
  for (const file of stylesheets('src/styles')) {
    const css = readFileSync(file, 'utf8');
    for (const match of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const [, selector, body] = match;
      if (ACCENT_FILL.test(body) && THEMED_INK.test(body)) {
        const line = css.slice(0, match.index).split('\n').length;
        offenders.push(`${file}:${line} ${selector.trim().split('\n').pop()}`);
      }
    }
  }
  assert.deepEqual(offenders, [], 'use color: var(--ink-on-accent) on accent fills');
});
