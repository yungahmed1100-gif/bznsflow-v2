// The owner dashboard's map: plain sections, some with a few views inside (Real Estate has six, below).
// Section ids never change by industry; only labels and views do (a clinic's Orders read as Visits).
// Old `?tab=` links (insights, expenses, contacts, broadcast, channels, business)
// keep working by landing on the section and view that now holds them.

const VIEWS = {
  stock: ['products', 'services'],
  money: ['insights', 'expenses'],
  customers: ['contacts', 'broadcast'],
  settings: ['channels', 'business', 'accounts'],
};
const ALIASES = {
  insights: ['money', 'insights'],
  expenses: ['money', 'expenses'],
  contacts: ['customers', 'contacts'],
  broadcast: ['customers', 'broadcast'],
  channels: ['settings', 'channels'],
  business: ['settings', 'business'],
};
// Catalyst is four tabs: Chats, Broadcasts, Customers, Settings. Settings holds BznsBrain (bzns.md and
// the catalog, Layla's behaviour, review) and Channels. Older links land on them.
const CATALYST_ALIASES = {
  broadcast: ['broadcasts'],
  contacts: ['customers'],
  stock: ['settings', 'brain'],
  channels: ['settings', 'channels'],
  business: ['settings', 'brain'],
  brain: ['settings', 'brain'],
};
// Settings' old views (Business details, Services & prices) are now BznsBrain's two tabs.
const CATALYST_VIEWS = { business: 'brain', services: 'brain' };
const CATALYST = Object.freeze({
  sections: ['chats', 'broadcasts', 'customers', 'settings'],
  views: { customers: [], settings: ['brain', 'channels'] },
});
// Real Estate on Ascend is six tabs (ascend/real-estate.md): Chats, Deals (the `work` key),
// Customers, Broadcasts, Insights and Settings. Today, Properties, Money and Team now live inside them.
const REAL_ESTATE_VIEWS = Object.freeze({
  work: ['board', 'viewings', 'properties', 'followups'],
  settings: ['brain', 'rules', 'team', 'business', 'channels', 'accounts'],
});
const REAL_ESTATE_ALIASES = {
  today: ['work', 'board'],
  orders: ['work', 'board'],
  stock: ['work', 'properties'],
  followups: ['work', 'followups'],
  money: ['insights'],
  expenses: ['insights'],
  team: ['settings', 'team'],
  broadcast: ['broadcasts'],
  contacts: ['customers'],
  channels: ['settings', 'channels'],
  business: ['settings', 'business'],
  brain: ['settings', 'brain'],
  accounts: ['settings', 'accounts'],
};
// Media & production is the same six tabs, with Productions as Work (ascend/media.md).
const MEDIA_VIEWS = Object.freeze({
  work: ['board', 'calendar', 'resources', 'followups'],
  settings: ['brain', 'rules', 'team', 'business', 'channels', 'accounts'],
});
const MEDIA_ALIASES = { ...REAL_ESTATE_ALIASES, stock: ['work', 'resources'] };
// Fitness & wellness: Memberships as Work, with Members · Classes · Plans · Follow-ups (ascend/fitness.md).
const FITNESS_VIEWS = Object.freeze({
  work: ['members', 'classes', 'plans', 'followups'],
  settings: ['brain', 'rules', 'team', 'business', 'channels', 'accounts'],
});
const FITNESS_ALIASES = {
  ...REAL_ESTATE_ALIASES,
  today: ['work', 'members'],
  orders: ['work', 'members'],
  stock: ['work', 'plans'],
};
// Dental clinics: Visits as Work, with Schedule · Visit list · Services · Follow-ups (ascend/dental.md).
const DENTAL_VIEWS = Object.freeze({
  work: ['schedule', 'visits', 'services', 'followups'],
  settings: ['brain', 'rules', 'team', 'business', 'channels', 'accounts'],
});
const DENTAL_ALIASES = {
  ...REAL_ESTATE_ALIASES,
  today: ['work', 'schedule'],
  orders: ['work', 'visits'],
  stock: ['work', 'services'],
};
// AC service: Jobs as Work, with Schedule · Jobs · Contracts · Units · Follow-ups (ascend/hvac.md). Contracts is a
// fifth view on Ahmed's instruction (2026-11-03): maintenance contracts are an AC business's steady income.
const HVAC_VIEWS = Object.freeze({
  work: ['schedule', 'jobs', 'contracts', 'units', 'followups'],
  settings: ['brain', 'rules', 'team', 'business', 'channels', 'accounts'],
});
const HVAC_ALIASES = {
  ...REAL_ESTATE_ALIASES,
  today: ['work', 'schedule'],
  orders: ['work', 'jobs'],
  stock: ['work', 'units'],
};
// Automotive workshops: Workshop as Work, with Board · Schedule · Parts · Follow-ups (ascend/automotive.md).
const AUTOMOTIVE_VIEWS = Object.freeze({
  work: ['board', 'schedule', 'parts', 'followups'],
  settings: ['brain', 'rules', 'team', 'workshop', 'business', 'channels', 'accounts'],
});
const AUTOMOTIVE_ALIASES = {
  ...REAL_ESTATE_ALIASES,
  today: ['work', 'board'],
  orders: ['work', 'board'],
  stock: ['work', 'parts'],
};
// Contractors: Projects as Work, with Projects · Procurement & site · Follow-ups (ascend/construction.md);
// milestones, variations, claims and retention live on each project.
const CONSTRUCTION_VIEWS = Object.freeze({
  work: ['projects', 'procurement', 'followups'],
  settings: ['brain', 'rules', 'team', 'site', 'business', 'channels', 'accounts'],
});
const CONSTRUCTION_ALIASES = {
  ...REAL_ESTATE_ALIASES,
  today: ['work', 'projects'],
  orders: ['work', 'projects'],
  stock: ['work', 'procurement'],
};
// Stores (ascend/retail.md, ascend/retail-tech.md): Orders, or Store & repairs, as Work. Insights keeps
// the store's money with its expenses; the old Today, Orders, Stock, Service, Money and Team links land inside.
const STORE_SETTINGS = ['brain', 'rules', 'team', 'business', 'channels', 'accounts'];
const RETAIL_VIEWS = Object.freeze({
  work: ['orders', 'products', 'requests', 'followups'],
  insights: ['overview', 'expenses'],
  settings: STORE_SETTINGS,
});
const RETAIL_ALIASES = {
  ...REAL_ESTATE_ALIASES,
  today: ['work', 'orders'],
  orders: ['work', 'orders'],
  stock: ['work', 'products'],
  money: ['insights'],
  expenses: ['insights', 'expenses'],
};
const TECH_VIEWS = Object.freeze({
  work: ['repairs', 'sales', 'devices', 'followups'],
  insights: ['overview', 'expenses'],
  settings: STORE_SETTINGS,
});
const TECH_ALIASES = {
  ...RETAIL_ALIASES,
  today: ['work', 'repairs'],
  service: ['work', 'repairs'],
  orders: ['work', 'sales'],
  stock: ['work', 'devices'],
};
// Packs whose Ascend workspace is the six tabs, with their Work views and old-link aliases.
const SIX_TAB_PACKS = Object.freeze({
  'real-estate': { views: REAL_ESTATE_VIEWS, aliases: REAL_ESTATE_ALIASES },
  media: { views: MEDIA_VIEWS, aliases: MEDIA_ALIASES },
  fitness: { views: FITNESS_VIEWS, aliases: FITNESS_ALIASES },
  dental: { views: DENTAL_VIEWS, aliases: DENTAL_ALIASES },
  automotive: { views: AUTOMOTIVE_VIEWS, aliases: AUTOMOTIVE_ALIASES },
  construction: { views: CONSTRUCTION_VIEWS, aliases: CONSTRUCTION_ALIASES },
  hvac: { views: HVAC_VIEWS, aliases: HVAC_ALIASES },
  retail: { views: RETAIL_VIEWS, aliases: RETAIL_ALIASES },
  'retail-tech': { views: TECH_VIEWS, aliases: TECH_ALIASES },
});
/** Which BznsBrain tab a URL opens: `part`, else the old Services & prices links open the catalog. */
export function brainPart(params) {
  const part = params.get('part');
  if (['bzns', 'catalog'].includes(part)) return part;
  return params.get('view') === 'services' || params.get('tab') === 'stock' ? 'catalog' : 'bzns';
}
// Rasil's Email tab is the same in every Ascend industry: campaigns, subscribers, then the domain and website form.
export const EMAIL_VIEWS = Object.freeze(['campaigns', 'subscribers', 'setup']);
const TEAM_PACKS = [
  'retail',
  'retail-tech',
  'dental',
  'real-estate',
  'media',
  'fitness',
  'clinic',
  'construction',
  'automotive',
  'hvac',
];
export const SECTION_ORDER = [
  'today',
  'chats',
  'audits',
  'broadcasts',
  'email',
  'orders',
  'stock',
  'service',
  'money',
  'customers',
  'team',
  'website',
  'settings',
];

// The menu shows at most five items (Ahmed, 2026-12-28): sections that belong together share one, and their pages
// become its tabs. Section ids, addresses and permissions do not change, so every old link still opens its page.
// The founder's Audits calendar keeps its address too, and is opened from the admin dashboard.
const MENU = [
  ['chats'],
  ['today', 'orders', 'work', 'stock', 'service', 'money', 'insights'],
  ['customers'],
  ['broadcasts', 'email'],
  ['settings', 'team', 'website'],
];
/**
 * The menu for a dashboard map. An item is named after its first section, which is also what it opens.
 * @param {{ sections: string[], views: Record<string, string[]> }} map
 * @returns {{ id: string, sections: string[] }[]}
 */
export function menuFor(map) {
  return MENU.map(ids => ids.filter(id => map.sections.includes(id)))
    .filter(sections => sections.length)
    .map(sections => ({ id: sections[0], sections }));
}
/** The menu item a section lives under, or null for one outside the menu. */
export const menuItemFor = (map, tab) => menuFor(map).find(item => item.sections.includes(tab)) || null;
/** The tabs of the menu item holding `tab`: each section's views, or the section itself. */
export function pageTabs(map, tab) {
  const item = menuItemFor(map, tab);
  return (item?.sections || []).flatMap(section => {
    const views = map.views[section] || [];
    return views.length > 1 ? views.map(view => ({ tab: section, view })) : [{ tab: section, view: null }];
  });
}

/** Preserve caller-owned URL parameters while clearing record state when changing sections. */
export function dashboardSearch(current, tab, extra = {}) {
  const params = new URLSearchParams(current);
  for (const key of [
    'tab',
    'view',
    'part',
    'chat',
    'queue',
    'order',
    'ledger',
    'repair',
    'create',
    'action',
    'low',
    'deal',
    'production',
    'member',
    'visit',
    'patient',
    'day',
    'stage',
    'filter',
    'metric',
    'segment',
    'period',
    'from',
    'quick',
    'job',
    'unit',
    'contract',
    'customer',
  ])
    params.delete(key);
  params.set('tab', tab);
  for (const [key, value] of Object.entries(extra)) params.set(key, value);
  return params;
}

/**
 * @param {{ modules: string[], setupRequired: boolean, pack?: { id: string } } | null} hasib the Hasib overview, or null when Hasib is off
 * @param {Record<string, boolean>} [capabilities]
 * @param {'manager' | 'employee'} [role] the role from the main overview, used until the Hasib overview arrives
 * @param {{ email?: boolean, website?: boolean, audits?: boolean }} [open] Rasil's Email tab, when the server says it is open to this account;
 *   the free website's onboarding and tracker, for an Ascend account; the free-audit calendar, for the founder only
 * @returns {{ sections: string[], views: Record<string, string[]> }}
 */
export function dashboardMap(
  hasib,
  capabilities = { broadcasts: true, money: true },
  role = 'manager',
  { email = false, website = false, audits = false } = {},
) {
  // Catalyst (no operations): Chats, Broadcasts, Customers, Settings. Ascend keeps the map below.
  if (!hasib && !capabilities.operations) {
    const sections = CATALYST.sections.filter(
      id => (id !== 'broadcasts' || capabilities.broadcasts) && (id !== 'settings' || role !== 'employee'),
    );
    return { sections, views: CATALYST.views, catalyst: true };
  }
  // The main overview already knows the role, so an employee never sees Settings flash while Hasib loads.
  const workspaceRole = hasib?.workspaceRole ?? role;
  const on = m => !!hasib && !hasib.setupRequired && hasib.modules.includes(m);
  const clinic = hasib?.pack?.id === 'clinic' && !hasib.setupRequired;
  // Dental: Services leads with its treatments (products are its supplies); Patients is one list, no mass messaging.
  const dental = on('orders') && hasib?.pack?.id === 'dental';
  const construction = hasib?.pack?.id === 'construction' && !hasib.setupRequired;
  const automotive = hasib?.pack?.id === 'automotive' && !hasib.setupRequired;
  // Real Estate's Properties is one listings screen, not products and services.
  const realEstate = hasib?.pack?.id === 'real-estate' && !hasib.setupRequired;
  const sixTab = !hasib?.setupRequired && SIX_TAB_PACKS[hasib?.pack?.id];
  if (sixTab) {
    const has = {
      chats: true,
      audits,
      work: true,
      customers: true,
      broadcasts: workspaceRole === 'manager' && capabilities.broadcasts !== false,
      email: email && workspaceRole === 'manager',
      insights: workspaceRole === 'manager' && capabilities.insights !== false,
      website: website && workspaceRole === 'manager',
      settings: workspaceRole !== 'employee',
    };
    return {
      sections: [
        'chats',
        'audits',
        'work',
        'customers',
        'broadcasts',
        'email',
        'insights',
        'website',
        'settings',
      ].filter(id => has[id]),
      views: { ...sixTab.views, customers: [], ...(email ? { email: EMAIL_VIEWS } : {}) },
      sixTab: true,
      packId: hasib.pack.id,
    };
  }
  // Services are edited in Business details, which is the manager's.
  const managerViews = list => list.filter(v => v !== 'services' || workspaceRole !== 'employee');
  const views = {
    stock:
      construction || automotive || realEstate
        ? []
        : on('stock')
          ? managerViews(dental ? ['services', 'products'] : VIEWS.stock)
          : ['services'],
    money: construction || automotive ? [] : VIEWS.money.filter(on),
    customers: clinic || dental ? ['contacts'] : capabilities.broadcasts ? VIEWS.customers : ['contacts'],
    // Accounts and VAT belong to Hasib's money, so they appear once an industry is set.
    // Automotive opens Settings on its workshop page (the business view); Channels stays one tab away.
    settings: construction
      ? []
      : automotive
        ? ['business', 'channels', 'accounts']
        : on('orders')
          ? VIEWS.settings
          : VIEWS.settings.filter(v => v !== 'accounts'),
  };
  const has = {
    today: !!hasib,
    chats: !clinic,
    orders: on('orders'),
    stock: on('stock'),
    service: on('repairs'),
    money: (construction || automotive ? on('insights') : views.money.length > 0) && capabilities.money !== false,
    customers: true,
    team: !!hasib && TEAM_PACKS.includes(hasib.pack?.id) && workspaceRole === 'manager',
    settings: workspaceRole !== 'employee',
    email: email && workspaceRole === 'manager',
    website: website && workspaceRole === 'manager',
    audits,
  };
  return { sections: SECTION_ORDER.filter(id => has[id]), views: email ? { ...views, email: EMAIL_VIEWS } : views };
}

/** The section and view to show for a URL, falling back to the home section. */
export function resolveTab(requestedTab, requestedView, map) {
  const aliases = map.sixTab
    ? (SIX_TAB_PACKS[map.packId] || SIX_TAB_PACKS['real-estate']).aliases
    : map.catalyst
      ? CATALYST_ALIASES
      : ALIASES;
  // Catalyst's and Real Estate's Broadcasts used to be a view of Customers.
  const [aliasTab, aliasView] =
    (map.catalyst || map.sixTab) && requestedTab === 'customers' && requestedView === 'broadcast'
      ? ['broadcasts']
      : aliases[requestedTab] || [];
  const tab = aliasTab || requestedTab;
  // Chats first (Ahmed, 2026-12-28); an account still choosing its sector starts on Today, which holds the setup.
  const home = !map.sixTab && map.sections[0] === 'today' ? 'today' : 'chats';
  if (!map.sections.includes(tab)) return { tab: home, view: map.views[home]?.[0] ?? null };
  const views = map.views[tab];
  if (!views) return { tab, view: null };
  if (views.length === 0) return { tab, view: null };
  const wanted = aliasView || (map.catalyst && CATALYST_VIEWS[requestedView]) || requestedView;
  return { tab, view: views.includes(wanted) ? wanted : views[0] };
}
