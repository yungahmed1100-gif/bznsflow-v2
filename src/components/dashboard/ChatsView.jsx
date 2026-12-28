import React, { useEffect, useState } from 'react';
import { usePolling, useDebounced } from '../../hooks/usePolling';
import { dashboard } from '../../lib/dashboard/api';
import { exportAccount } from '../../lib/dashboard/exports';
import { ConversationRow, waits } from './ConversationRow';
import { ThreadView } from './ThreadView';
import { Icon } from '../ui/Icon';
import { dashboardPermissions } from '../../lib/dashboard/permissions';

const FILTERS = ['all', 'waiting', 'handling'];
/** Conversation list + active thread. Desktop shows both; phones show one at a time. */
export function ChatsView({ s, overview, selected, onSelect, reminder = null }) {
  const [search, setSearch] = useState('');
  const [channel, setChannel] = useState(''),
    [filter, setFilter] = useState('all');
  const [exporting, setExporting] = useState(false),
    [exportError, setExportError] = useState('');
  const { canExport } = dashboardPermissions(overview);
  const exportAll = async () => {
    setExporting(true);
    setExportError('');
    try {
      await exportAccount({
        lang: s.lang,
        business: overview.business.name,
        fieldKeys: overview.qualification.fields.map(f => f.key),
      });
    } catch (e) {
      setExportError(s.reason(e.reason));
    } finally {
      setExporting(false);
    }
  };
  const query = useDebounced(search.trim(), 300);
  const [extra, setExtra] = useState({ items: [], cursor: undefined });
  useEffect(() => {
    setExtra({ items: [], cursor: undefined });
  }, [channel, query, filter]);
  const list = usePolling(async () => {
    const result = await dashboard('conversations', {
      status: filter,
      ...(query ? { search: query } : {}),
      ...(channel ? { channel } : {}),
    });
    return result;
  }, [query, channel, filter]);
  const items = [
    ...(list.data?.items || []),
    ...extra.items.filter(i => !(list.data?.items || []).some(x => x.id === i.id)),
  ];
  const waiting = list.data?.waiting;
  // Only a business with both channels needs to tell them apart.
  const channels = new Set([
    ...(overview.integration ? ['whatsapp'] : []),
    ...(overview.instagram?.connected ? ['instagram'] : []),
    ...items.map(i => i.channel || 'whatsapp'),
  ]);
  const bothChannels = channels.size > 1 || !!channel;
  // Waiting chats that can still be answered freely come first; every other chat keeps its place in time.
  const now = Date.now();
  const first = filter === 'all' && !query ? items.filter(i => waits(i) && i.windowOpenUntil > now) : [];
  const groups = first.length
    ? [
        ['waitingFirst', first],
        ['otherChats', items.filter(i => !first.includes(i))],
      ].filter(([, rows]) => rows.length)
    : [['', items]];
  const cursor = extra.cursor === undefined ? list.data?.cursor : extra.cursor;
  const [loadingMore, setLoadingMore] = useState(false),
    [moreError, setMoreError] = useState('');
  const loadMore = async () => {
    if (loadingMore) return;
    setLoadingMore(true);
    setMoreError('');
    try {
      const result = await dashboard('conversations', {
        cursor,
        status: filter,
        ...(channel ? { channel } : {}),
      });
      setExtra(e => ({ items: [...e.items, ...result.items], cursor: result.cursor }));
    } catch (e) {
      setMoreError(s.reason(e.reason));
    } finally {
      setLoadingMore(false);
    }
  };
  return (
    <div className={`ld-chats ${selected ? 'has-thread' : ''}`}>
      <section className="ld-list" aria-label={s.t('chats')}>
        {reminder}
        <div className="ld-list-head">
          <div className="ld-list-title">
            <h1>{s.t('chats')}</h1>
            {canExport && (
              <details className="ld-menu">
                <summary className="ld-icon-button" aria-label={s.t('chatOptions')}>
                  <Icon name="more" size={20} />
                </summary>
                <div className="ld-menu-list">
                  <button type="button" disabled={exporting} onClick={exportAll}>
                    {exporting ? s.t('exporting') : s.t('exportAll')}
                  </button>
                </div>
              </details>
            )}
          </div>
          {exportError && (
            <p className="ld-inline-error" role="alert">
              {exportError}
            </p>
          )}
          <label className="ld-search">
            <span className="ld-visually-hidden">{s.t('searchChats')}</span>
            <input
              type="search"
              value={search}
              placeholder={s.t('searchChats')}
              onChange={e => {
                setSearch(e.target.value);
                setExtra({ items: [], cursor: undefined });
              }}
            />
          </label>
          {bothChannels && (
            <label className="ld-channel">
              <span className="ld-visually-hidden">{s.ar ? 'القناة' : 'Channel'}</span>
              <select
                value={channel}
                onChange={e => {
                  setChannel(e.target.value);
                  setExtra({ items: [], cursor: undefined });
                }}
              >
                <option value="">{s.ar ? 'كل القنوات' : 'All channels'}</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="instagram">Instagram</option>
              </select>
            </label>
          )}
          <div className="ld-filters" role="group" aria-label={s.t('chatFilters')}>
            {FILTERS.map(id => (
              <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
                {s.t(`filter_${id}`)}
                {id === 'waiting' && waiting?.count > 0 && (
                  <span className="ld-filter-count">
                    {waiting.count}
                    {waiting.more ? '+' : ''}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        {list.loading && !list.data ? (
          <p className="ld-state" role="status">
            {s.t('loading')}
          </p>
        ) : list.error && !list.data ? (
          <p className="ld-state" role="alert">
            {s.reason(list.error.reason)}{' '}
            <button className="ld-link" onClick={() => list.refresh()}>
              {s.t('retry')}
            </button>
          </p>
        ) : !items.length ? (
          <p className="ld-state">
            {s.t(
              query
                ? 'noResults'
                : filter === 'waiting'
                  ? 'noWaiting'
                  : filter === 'handling'
                    ? 'noHandling'
                    : 'noChats',
            )}
          </p>
        ) : (
          <div className="ld-conversations">
            {groups.map(([title, rows]) => (
              <React.Fragment key={title}>
                {title && <h2 className="ld-group">{s.t(title)}</h2>}
                <ul>
                  {rows.map(item => (
                    <ConversationRow
                      key={item.id}
                      s={s}
                      item={item}
                      selected={selected === item.id}
                      bothChannels={bothChannels}
                      timezone={overview.timezone}
                      onSelect={onSelect}
                    />
                  ))}
                </ul>
              </React.Fragment>
            ))}
          </div>
        )}
        {moreError && (
          <p className="ld-inline-error" role="alert">
            {moreError}
          </p>
        )}
        {!query && cursor && (
          <button type="button" className="ld-button ld-quiet ld-more" disabled={loadingMore} onClick={loadMore}>
            {loadingMore ? s.t('loading') : s.t('loadMore')}
          </button>
        )}
      </section>
      <section className="ld-thread-pane" aria-label={s.t('selectChat')}>
        {selected ? (
          <ThreadView
            key={selected}
            s={s}
            overview={overview}
            conversationId={selected}
            onBack={() => onSelect(null)}
            onChanged={() => {
              setExtra({ items: [], cursor: undefined });
              list.refresh({ quiet: true });
            }}
          />
        ) : (
          <p className="ld-state ld-empty-thread">{s.t('selectChat')}</p>
        )}
      </section>
    </div>
  );
}
