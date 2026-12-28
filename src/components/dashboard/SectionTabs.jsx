import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { dashboardSearch } from '../../lib/dashboard/navigation';
import { pageTabLabel } from '../../lib/dashboard/view-strings';
import { inPlace } from '../../lib/plain-click';

/**
 * The pages behind one menu item, as links so each has its own URL (`tabs` from navigation.js pageTabs).
 * Each link keeps the page's own parameters (dashboardSearch) and opens in a new
 * tab on Cmd/Ctrl-click like any link; a plain click switches the view in place.
 */
export function SectionTabs({ s, tabs, tab, view, onSelect }) {
  const [params] = useSearchParams();
  if (!tabs || tabs.length < 2) return null;
  return (
    <nav className="ld-section-tabs" aria-label={s.t('sectionViews')}>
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
