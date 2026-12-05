// The free WhatsApp link generator's helpers (src/lib/wa-me.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { buttonSnippet, fullNumber, waMeLink } from '../src/lib/wa-me.js';

test('numbers become full international digits, the way WhatsApp asks for them', () => {
  assert.equal(fullNumber('968', '9123 4567'), '96891234567');
  assert.equal(fullNumber('968', '+968 9123-4567'), '96891234567', 'country code typed twice is kept once');
  assert.equal(fullNumber('20', '010 1234 5678'), '201012345678', 'trunk zero dropped');
  assert.equal(fullNumber('0044', '(0)20 7946 0018'), '442079460018');
  assert.equal(fullNumber('968', '12'), '', 'too short');
  assert.equal(fullNumber('', ''), '');
  assert.equal(fullNumber('968', '1234567890123456'), '', 'too long');
});

test('the link is wa.me with an encoded message, or none', () => {
  assert.equal(waMeLink('96891234567', ''), 'https://wa.me/96891234567');
  assert.equal(waMeLink('96891234567', '  '), 'https://wa.me/96891234567');
  assert.equal(
    waMeLink('96891234567', 'مرحباً & hi?'),
    `https://wa.me/96891234567?text=${encodeURIComponent('مرحباً & hi?')}`,
  );
});

test('the website button escapes the link and label', () => {
  const html = buttonSnippet('https://wa.me/1?text=a&b"', 'Chat <now>');
  assert.match(html, /href="https:\/\/wa\.me\/1\?text=a&amp;b&quot;"/);
  assert.match(html, />Chat &lt;now&gt;<\/a>$/);
  assert.doesNotMatch(html, /<now>/);
});
