// Chats stay until the business deletes them (Ahmed, 2026-12-28), including those of an earlier connection,
// and a closed 24-hour window can be reopened with one approved follow-up template.
import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { blueHarness, seedTenant } from './helpers/blue-tenant.mjs';
import { DELETE_BATCH, expiredText, settleExpiredMessage } from '../convex/blueContacts.js';
import { FOLLOWUP_TEMPLATE, followupTemplate, pickFollowup } from '../config/layla-followup.js';
import { STOP_BUTTON } from '../config/layla-optout.js';
import { sanitizeTemplate } from '../config/layla-templates.js';
import { ensureFollowupTemplate } from '../api/_lib/layla/templates.js';

const DAY = 86400000;
async function tenant() {
  const h = blueHarness();
  await h.enable();
  const a = await seedTenant(h.m, { name: 'a', plan: 'ascend' });
  await h.messaging('activate', { sessionHash: a.sessionHash });
  return { h, a, sessionHash: a.sessionHash };
}

test('a message dated by the earlier 30-day rule is kept, clinical text still goes after a day', async () => {
  const { h, a } = await tenant();
  await h.inbound(a, { text: 'Old but wanted' });
  const row = h.m.table('blueMessages').find(m => m.direction === 'in');
  const at = row.at;
  h.m.advance(31 * DAY);
  const legacy = { ...row, textExpiresAt: at + 30 * DAY, expiresAt: at + 30 * DAY };
  const kept = await expiredText(h.m.ctx, legacy, h.m.now());
  assert.equal('text' in kept, false);
  assert.ok(kept.textExpiresAt > h.m.now() + 1000 * DAY);
  const clinical = await expiredText(h.m.ctx, { ...row, textExpiresAt: at + DAY }, h.m.now());
  assert.equal(clinical.text, undefined);
  assert.ok('text' in clinical);

  await settleExpiredMessage(h.m.ctx, legacy, h.m.now());
  assert.ok((await h.m.db.get(row._id)).expiresAt > h.m.now(), 'its chat exists, so it stays');
  await h.m.db.delete(row.conversationId);
  await settleExpiredMessage(h.m.ctx, legacy, h.m.now());
  assert.equal(await h.m.db.get(row._id), null, 'nothing outlives a deleted chat');
});

test('deleting a contact removes a very long chat completely, in passes', async () => {
  const { h, a, sessionHash } = await tenant();
  await h.inbound(a, { text: 'First' });
  const row = h.m.table('blueMessages').find(m => m.direction === 'in');
  const { _id, _creationTime, ...copy } = row;
  for (let i = 0; i < DELETE_BATCH; i++) await h.m.db.insert('blueMessages', { ...copy, key: `k${i}`, at: row.at + i });
  const contactId = h.m.table('blueContacts')[0]._id;
  const remove = () => h.dashboard('contact_delete', { sessionHash, contactId, confirm: true });
  assert.deepEqual((await remove()).value, { deleted: false });
  assert.equal(h.m.table('blueContacts')[0].state, 'active', 'still listed, so it can be finished');
  assert.deepEqual((await remove()).value, { deleted: true });
  assert.equal(h.m.table('blueMessages').filter(m => m.direction === 'in').length, 0);
  assert.equal(h.m.table('blueConversations').length, 0);
});

test('chats of an earlier connection can be read and exported, and nothing can be sent from them', async () => {
  const { h, a, sessionHash } = await tenant();
  await h.inbound(a, { text: 'From the old number' });
  const person = h.m.table('blueConversations')[0];
  await h.m.db.patch(person._id, { integrationId: 'earlier-connection' });
  const { items } = (await h.dashboard('conversations', { sessionHash })).value;
  assert.equal(items.length, 1);
  assert.equal(items[0].earlier, true);
  const found = (await h.dashboard('conversations', { sessionHash, search: '9689111' })).value.items;
  assert.equal(found[0]?.earlier, true);
  const thread = (await h.dashboard('thread', { sessionHash, conversationId: person._id })).value;
  assert.equal(thread.conversation.earlier, true);
  assert.equal(thread.messages[0].text, 'From the old number');
  assert.equal((await h.dashboard('export_chat', { sessionHash, conversationId: person._id })).ok, true);
  const reply = await h.messaging('manual_reply', {
    sessionHash,
    conversationId: person._id,
    text: 'Hi',
    requestId: randomUUID(),
  });
  assert.equal(reply.ok, false);
  const version = person.version || 0;
  for (const operation of ['takeover_handoff', 'return_handoff'])
    assert.equal(
      (await h.dashboard(operation, { sessionHash, conversationId: person._id, expectedVersion: version })).ok,
      false,
      operation,
    );
});

test('the follow-up template is sendable, names the business and carries the opt-out button', () => {
  for (const language of ['ar', 'en']) {
    const t = followupTemplate(language, ' Muscat {{1}}\nHomes ');
    const components = JSON.parse(t.components);
    assert.ok(components[0].text.includes('Muscat 1 Homes'));
    assert.match(components[1].buttons[1].text, STOP_BUTTON);
    const record = sanitizeTemplate({ id: '9', ...t, components, status: 'APPROVED' });
    assert.equal(record.sendable, true);
    assert.deepEqual(record.variables, []);
  }
  assert.equal(followupTemplate('en', '  '), null);
  const both = ['ar', 'en'].map(language => ({ name: FOLLOWUP_TEMPLATE, language, sendable: true, variables: [] }));
  assert.equal(pickFollowup(both, 'en').language, 'en');
  assert.equal(pickFollowup([both[0]], 'en').language, 'ar');
  assert.equal(pickFollowup([{ ...both[0], sendable: false }], 'ar'), null);
});

test('setting up the follow-up submits only the languages Meta does not have', async () => {
  const posts = [];
  const existing = [
    { name: FOLLOWUP_TEMPLATE, language: 'ar', status: 'APPROVED' },
    { name: `${FOLLOWUP_TEMPLATE}_old`, language: 'en', status: 'APPROVED' },
  ];
  const fetcher = async (url, init) => {
    if (init.method === 'POST') posts.push(new URLSearchParams(init.body));
    return new Response(JSON.stringify(init.method === 'POST' ? { id: '5', status: 'PENDING' } : { data: existing }));
  };
  const args = {
    c: { version: 'v25.0' },
    integration: { waba: '2' },
    token: 't',
    fetcher,
    businessName: 'Muscat Homes',
  };
  assert.deepEqual(await ensureFollowupTemplate(args), [
    { language: 'ar', status: 'APPROVED' },
    { language: 'en', status: 'PENDING' },
  ]);
  assert.equal(posts.length, 1);
  assert.equal(posts[0].get('language'), 'en');
  assert.equal(posts[0].get('category'), 'MARKETING');
  await assert.rejects(ensureFollowupTemplate({ ...args, businessName: '' }), { code: 'business_name_required' });
  assert.equal(posts.length, 1);
});
