import React, { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { dashboardSearch } from '../../lib/dashboard/navigation';
import { pageTabLabel } from '../../lib/dashboard/view-strings';
import { inPlace } from '../../lib/plain-click';

/** Slides a row of tabs just enough to show the open one whole; the page itself never moves. */
function showCurrent(row) {
  const open = row?.querySelector('[aria-current="page"]');
  if (!open) return;
  const box = row.getBoundingClientRect(),
    tab = open.getBoundingClientRect();
  if (tab.left >= box.left && tab.right <= box.right) return;
  row.scrollLeft += tab.left + tab.width / 2 - (box.left + box.width / 2);
}

/**
 * The pages behind one menu item, as links so each has its own URL (`tabs` from navigation.js pageTabs).
 * Each link keeps the page's own parameters (dashboardSearch) and opens in a new
 * tab on Cmd/Ctrl-click like any link; a plain click switches the view in place.
 */
export function SectionTabs({ s, tabs, tab, view, onSelect }) {
  const [params] = useSearchParams();
  const row = useRef(null);
  const count = tabs?.length || 0;
  // On a phone the row is wider than the screen: opening a page from a link must still show which tab is open.
  useEffect(() => showCurrent(row.current), [tab, view, count]);
  if (count < 2) return null;
  return (
    <nav className="ld-section-tabs" aria-label={s.t('sectionViews')} ref={row}>
      {tabs.map(page => {
        const extra = page.view ? { view: page.view } : {};
        return (
          <a
            key={`${page.tab}-${page.view}`}
            href={`?${dashboardSearch(params, page.tab, extra)}`}
            aria-current={page.tab === tab && (!page.view || page.view === view) ? 'page' : undefined}
            onClick={inPlace(() => onSelect(page.tab, extra))}
          >
            {pageTabLabel(s, page)}
          </a>
        );
      })}
    </nav>
  );
}
