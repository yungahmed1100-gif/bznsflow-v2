// The menu holds at most five items (Ahmed, 2026-12-28), and grouping loses nothing: every section a workspace
// offers is a tab of exactly one item, except the founder's Audits, which open from the admin dashboard.
import test from 'node:test';
import assert from 'node:assert/strict';
import { dashboardMap, menuFor, menuItemFor, pageTabs, resolveTab } from '../src/lib/dashboard/navigation.js';
import { pageTabLabel } from '../src/lib/dashboard/view-strings.js';
import { createStrings } from '../src/lib/dashboard/strings.js';
import { livePackSummaries } from '../config/hasib-packs.js';

const ALL_OPEN = { email: true, website: true, audits: true };
const CAPABILITIES = { broadcasts: true, money: true, operations: true, insights: true };
const sector = (id, workspaceRole = 'manager') =>
  dashboardMap(
    { pack: { id }, modules: ['orders', 'stock', 'expenses', 'insights'], setupRequired: false, workspaceRole },
    CAPABILITIES,
    workspaceRole,
    ALL_OPEN,
  );
const workspaces = () => [
  ...livePackSummaries().map(({ id }) => [id, id, sector(id)]),
  ['catalyst', undefined, dashboardMap(null, { broadcasts: true })],
  ['no sector yet', undefined, dashboardMap({ modules: [], setupRequired: true }, CAPABILITIES, 'manager', ALL_OPEN)],
  [
    'older workspace',
    undefined,
    dashboardMap(
      { modules: ['orders', 'stock', 'repairs', 'expenses', 'insights'], setupRequired: false },
      CAPABILITIES,
      'manager',
      ALL_OPEN,
    ),
  ],
];

test('every workspace has at most five menu items, Chats first, and no section is lost', () => {
  for (const [name, , map] of workspaces()) {
    const menu = menuFor(map);
    assert.ok(menu.length <= 5, `${name}: ${menu.length} items`);
    assert.equal(menu[0].id, 'chats', name);
    const grouped = menu.flatMap(item => item.sections);
    assert.equal(new Set(grouped).size, grouped.length, `${name}: each section once`);
    assert.deepEqual(
      map.sections.filter(id => !grouped.includes(id)),
      map.sections.includes('audits') ? ['audits'] : [],
    );
    for (const item of menu) {
      const tabs = pageTabs(map, item.id);
      for (const section of item.sections)
        assert.ok(
          tabs.some(t => t.tab === section),
          `${name}: ${section}`,
        );
      // A tab opens the page it names.
      for (const t of tabs) {
        const opened = resolveTab(t.tab, t.view, map);
        assert.equal(opened.tab, t.tab, `${name}: ${t.tab}`);
        if (t.view) assert.equal(opened.view, t.view, `${name}: ${t.tab} › ${t.view}`);
      }
    }
  }
});

test('the tabs of one menu item have different names in both languages', () => {
  for (const [name, packId, map] of workspaces())
    for (const lang of ['en', 'ar']) {
      const s = createStrings(lang, packId);
      for (const { id } of menuFor(map)) {
        const names = pageTabs(map, id).map(t => pageTabLabel(s, t));
        assert.equal(new Set(names).size, names.length, `${name} ${lang} ${id}: ${names.join(' | ')}`);
        for (const label of names) assert.doesNotMatch(label, /^[a-z]+(_[a-z]+)*$/, `${name} ${lang} ${id}: raw key`);
      }
    }
});

test('a six-tab workspace opens on Chats; its staff see three items', () => {
  assert.deepEqual(resolveTab(null, null, sector('retail')), { tab: 'chats', view: null });
  assert.deepEqual(
    menuFor(sector('retail', 'employee')).map(i => i.id),
    ['chats', 'work', 'customers'],
  );
  const map = sector('retail');
  assert.equal(menuItemFor(map, 'insights').id, 'work');
  assert.equal(menuItemFor(map, 'email').id, 'broadcasts');
  assert.equal(menuItemFor(map, 'website').id, 'settings');
  assert.equal(menuItemFor(map, 'audits'), null);
});
