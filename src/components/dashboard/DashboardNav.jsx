import React, { useState } from 'react';
import { hasibPack, livePackSummaries, industryCatalog } from '../../../config/hasib-packs';
import { Dialog } from './Dialog';
import { dashboardSearch } from '../../lib/dashboard/navigation';
import { inPlace } from '../../lib/plain-click';

// One icon per section, in the order the owner meets them.
const ICONS = {
  today: 'M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z',
  chats: 'M4 4h16v12H7l-3 3V4zm3 4v2h10V8H7zm0 3v2h7v-2H7z',
  audits:
    'M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V2zM5 9v10h14V9H5zm2 2h4v4H7v-4z',
  broadcasts:
    'M3 10v4h3l5 4V6l-5 4H3zm13.5 2A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z',
  email:
    'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.6 2L12 12.2 19.4 7H4.6zM20 8.9l-8 5.6-8-5.6V17h16V8.9z',
  website:
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.9a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4zM4.3 14a8.2 8.2 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4H4.3zm.8 2h2.9c.3 1.3.8 2.5 1.4 3.6A8 8 0 0 1 5.1 16zM8 8H5.1a8 8 0 0 1 4.3-3.6C8.8 5.5 8.3 6.7 8 8zm4 12c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h2.9a8 8 0 0 1-4.3 3.6zm1.7-5.6a16.5 16.5 0 0 0 0-4h3.4a8.2 8.2 0 0 1 0 4h-3.4z',
  orders: 'M6 2h12l2 4v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6l2-4zm0 4h12l-1-2H7L6 6zm2 5v2h8v-2H8zm0 4v2h5v-2H8z',
  stock:
    'M12 2 3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.6 8 12 11.7 5.4 8 12 4.3zM5 9.7l6 3.4v6.6l-6-3.3V9.7zm8 10v-6.6l6-3.4v6.7l-6 3.3z',
  service:
    'M22.7 19.3 13.6 10.2a6 6 0 0 0-7.8-7.8l3.9 3.9-2.8 2.8-3.9-3.9a6 6 0 0 0 7.8 7.8l9.1 9.1a1 1 0 0 0 1.4 0l1.4-1.4a1 1 0 0 0 0-1.4z',
  money: 'M3 6h18v12H3V6zm2 2v8h14V8H5zm7 1.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM6 9h2v2H6V9zm10 4h2v2h-2v-2z',
  customers: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z',
  team: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8-1a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8 13c-3.3 0-6 1.7-6 4v2h12v-2c0-2.3-2.7-4-6-4zm8-.5c-.8 0-1.5.1-2.2.3 1.4 1 2.2 2.4 2.2 4.2v2h6v-2c0-2.5-2.7-4.5-6-4.5z',
  work: 'M3 21V9l9-6 9 6v12h-6v-7H9v7H3zm8-11h2V8h-2v2z',
  insights: 'M4 20V10h3v10H4zm6.5 0V4h3v16h-3zM17 20v-7h3v7h-3z',
  settings:
    'M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3.3h-4L10.7 6a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.4 7.4 0 0 0 1.7 1l.3 2.6h4l.3-2.6a7.4 7.4 0 0 0 1.7-1l2.5 1 2-3.5-2.1-1.6zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z',
};
const HASIB_LABELS = new Set(['orders', 'stock', 'service']);
// Phones (2026-10-31): a bottom tab bar holds the sections owners open most, in thumb reach; the rest, the
// language and the account links sit behind More. Four sections at most, picked in this order of need.
const TAB_PRIORITY = ['chats', 'work', 'today', 'orders', 'service', 'customers', 'broadcasts', 'insights', 'settings'];
const TAB_LIMIT = 4;
/** The sections that get their own tab on a phone, in the order the sidebar shows them. */
export function phoneTabs(sections) {
  const picked = TAB_PRIORITY.filter(id => sections.includes(id)).slice(0, TAB_LIMIT);
  return sections.filter(id => picked.includes(id));
}
const MORE_ICON =
  'M5 10.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm7 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm7 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z';

/**
 * Labelled desktop sidebar. On phones the same destinations become a bottom tab bar, and More opens a native
 * dialog with every section plus the language and account links (`extras`, each { href, label, lang? }), which
 * close the sidebar on desktop. `items` is the menu (navigation.js menuFor); `switcher` is the founder's sector choice.
 */
export function DashboardNav({
  s,
  h,
  items,
  tab,
  onSelect,
  badges = {},
  packId,
  business,
  preview,
  search = '',
  extras = [],
  switcher = null,
}) {
  const [open, setOpen] = useState(false);
  const pack = hasibPack(packId);
  // A preview pack (Media in the local demo) names its sector too; it never reads "Catalyst" on Ascend.
  const sector =
    livePackSummaries().find(item => item.id === packId) ||
    industryCatalog().find(item => item.id === packId && item.built);
  const sections = items.map(item => item.id);
  const current = items.find(item => item.sections.includes(tab))?.id;
  const label = id =>
    // Broadcasts and Rasil's email share one item.
    id === 'broadcasts' && items.some(item => item.sections.includes('email'))
      ? s.t('marketing')
      : id === 'team'
        ? s.ar
          ? 'الفريق'
          : 'Team'
        : packId && ['orders', 'stock', 'work'].includes(id)
          ? pack.ownerUi[id === 'stock' ? 'stock' : 'work'][s.ar ? 'ar' : 'en']
          : HASIB_LABELS.has(id)
            ? h.t(id)
            : s.t(id);
  // Deals counts follow-ups that need someone now; Orders counts what Layla is waiting on.
  const badgeLabel = id =>
    id === 'work' ? (s.ar ? 'متابعات تحتاج إجراء' : 'Follow-ups needing action') : h.t('laylaWaitingTile');
  // The sidebar and drawer links carry data-section; the phone tab bar's copies carry data-tab, so a page
  // never has two elements answering to the same section.
  const link = (id, attr = 'data-section') => (
    <a
      href={`?${dashboardSearch(search, id)}`}
      {...{ [attr]: id }}
      aria-current={current === id ? 'page' : undefined}
      onClick={inPlace(() => {
        onSelect(id);
        setOpen(false);
      })}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
        <path d={ICONS[id]} fill="currentColor" />
      </svg>
      <span>{label(id)}</span>
      {badges[id] > 0 && (
        <span className="ld-nav-badge" aria-label={badgeLabel(id)}>
          {badges[id]}
        </span>
      )}
    </a>
  );
  const links = (
    <ul>
      {sections.map(id => (
        <li key={id}>{link(id)}</li>
      ))}
    </ul>
  );
  const tabs = phoneTabs(sections);
  const inMore = current && !tabs.includes(current);
  return (
    <>
      <nav className="ld-nav" aria-label={s.t('nav')}>
        <div className="ld-workspace">
          <small>{preview ? (s.ar ? 'معاينة القطاع' : 'Sector preview') : s.ar ? 'مساحة العمل' : 'Workspace'}</small>
          <strong>{sector ? (s.ar ? sector.ar : sector.en) : 'Catalyst'}</strong>
          {business && <span>{business}</span>}
          {switcher}
        </div>
        <div className="ld-desktop-nav">{links}</div>
      </nav>
      {extras.length > 0 && (
        <ul className="ld-side-foot">
          {extras.map(x => (
            <li key={x.href}>
              <a className={x.className} href={x.href} lang={x.lang}>
                {x.label}
              </a>
            </li>
          ))}
        </ul>
      )}
      {/* Phones only: its own landmark, so the sidebar's links are never counted twice. */}
      <nav className="ld-tabbar-nav" aria-label={s.t('nav')}>
        <ul className="ld-tabbar">
          {tabs.map(id => (
            <li key={id}>{link(id, 'data-tab')}</li>
          ))}
          <li>
            {/* More keeps the ld-nav-trigger class: it is the phone's way into every section. When the open
                section lives behind it, More takes that section's colour and name so the owner knows where they are. */}
            <button
              type="button"
              className="ld-nav-trigger ld-tabbar-more"
              data-tab={inMore ? current : undefined}
              aria-current={inMore ? 'page' : undefined}
              aria-expanded={open}
              aria-haspopup="dialog"
              onClick={() => setOpen(true)}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
                <path d={inMore ? ICONS[current] : MORE_ICON} fill="currentColor" />
              </svg>
              <span>{inMore ? label(current) : s.ar ? 'المزيد' : 'More'}</span>
            </button>
          </li>
        </ul>
        {open && (
          <Dialog s={s} title={s.t('nav')} onClose={() => setOpen(false)}>
            <div className="ld-drawer-nav" dir={s.ar ? 'rtl' : 'ltr'}>
              {links}
              {extras.length > 0 && (
                <ul className="ld-drawer-extras">
                  {extras.map(x => (
                    <li key={x.href}>
                      <a href={x.href} lang={x.lang}>
                        {x.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Dialog>
        )}
      </nav>
    </>
  );
}
