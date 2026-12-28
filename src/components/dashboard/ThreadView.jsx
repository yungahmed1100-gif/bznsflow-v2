import { ChatOrders } from '../hasib/ChatOrders';
import { WorkContext } from '../hasib/workspace/WorkContext';
import { CapturedDetails } from './CapturedDetails';
import { useHasib } from '../hasib/HasibContext';
import { OffersPanel } from '../hasib/workspace/OffersPanel.jsx';
import { LaylaSwitch } from './LaylaSwitch';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePolling } from '../../hooks/usePolling';
import { dashboard, messaging } from '../../lib/dashboard/api';
import { formatPhone } from '../../lib/dashboard/phone';
import { formatDay, formatDateTime, sameDay } from '../../lib/dashboard/format';
import { exportChat } from '../../lib/dashboard/exports';
import { MessageBubble } from './MessageBubble';
import { QualificationChip } from './Badges';
import { Icon } from '../ui/Icon';
import { CampaignWizard } from './CampaignWizard';
import { WindowClosed } from './WindowClosed';
import { Dialog } from './Dialog';
import { dashboardPermissions } from '../../lib/dashboard/permissions';
import { handoffReason } from '../../lib/dashboard/handoff';

const newRequestId = () => crypto.randomUUID();
// The details panel opens by itself where it fits beside the messages, until the owner closes it. This window width
// leaves the chat the 780px at which dashboard-shell.css puts the panel beside the messages instead of over them.
const DETAILS = 'ld-chat-details',
  DETAILS_FIT = 1340;
const detailsOpenByDefault = () => {
  if (window.innerWidth < DETAILS_FIT) return false;
  try {
    return localStorage.getItem(DETAILS) !== 'closed';
  } catch {
    return true;
  }
};

export function ThreadView({ s, overview, conversationId, onBack, onChanged }) {
  const hb = useHasib();
  const thread = usePolling(() => dashboard('thread', { conversationId }), [conversationId]);
  const [draft, setDraft] = useState({ text: '', id: newRequestId() });
  const [busy, setBusy] = useState(''),
    [error, setError] = useState(''),
    // true opens the template picker; a template opens straight on its last step.
    [templateOpen, setTemplateOpen] = useState(false);
  const [earlier, setEarlier] = useState({ messages: [], before: undefined });
  const [details, setDetails] = useState(detailsOpenByDefault);
  const showDetails = next => {
    setDetails(next);
    if (window.innerWidth < DETAILS_FIT) return;
    try {
      localStorage.setItem(DETAILS, next ? 'open' : 'closed');
    } catch {
      // Private browsing without storage: the choice lasts for this chat only.
    }
  };
  const scroller = useRef(null),
    stick = useRef(true);
  const data = thread.data;
  const count = data?.messages?.length || 0;
  useLayoutEffect(() => {
    if (stick.current && scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [count]);
  useEffect(() => {
    setError('');
  }, [conversationId]);

  if (thread.loading && !data)
    return (
      <p className="ld-state" role="status">
        {s.t('loading')}
      </p>
    );
  if (thread.error && !data)
    return (
      <div className="ld-state" role="alert">
        <p>{s.reason(thread.error.reason)}</p>
        <button className="ld-button" onClick={onBack}>
          {s.t('back')}
        </button>
      </div>
    );
  const { contact, conversation } = data;
  // Older pages are kept locally; the polled page always holds the newest messages.
  const messages = [...earlier.messages.filter(m => !data.messages.some(x => x.id === m.id)), ...data.messages];
  const olderCursor = earlier.before === undefined ? data.before : earlier.before;
  const loadEarlier = () =>
    act('earlier', async () => {
      const page = await dashboard('thread', { conversationId, before: olderCursor });
      stick.current = false;
      setEarlier(e => ({ messages: [...page.messages, ...e.messages], before: page.before }));
    });
  const now = Date.now();
  const windowOpen = conversation.windowOpenUntil > now;
  const name = contact.nameSource === 'number' ? formatPhone(contact.number) : contact.name;
  // Dental chats keep text for 24 hours only (the captured details stay). Catalyst has no sector
  // rules, so only the industry plans (Hasib on) can be clinical.
  const clinical = !!overview?.capabilities?.operations && (contact.sectorId === 'dental' || s.packId === 'dental');

  const act = async (label, task) => {
    setBusy(label);
    setError('');
    try {
      await task();
      await thread.refresh({ quiet: true });
      onChanged();
    } catch (e) {
      setError(s.reason(e.reason));
    } finally {
      setBusy('');
    }
  };
  const takeover = conversation.takeover;
  // A chat from a number or account that is no longer connected: readable, nothing to switch or send.
  const disconnected = !!conversation.earlier;
  const lastWords = messages.filter(m => m.direction === 'in' && m.text && !m.shared).at(-1)?.text;
  const handoff = conversation.handoff || { state: takeover ? 'open' : 'none', version: 0 };
  const send = e => {
    e.preventDefault();
    const text = draft.text.trim();
    if (!text) return;
    // Resubmitting unchanged text reuses the request id, so a retry never duplicates; editing starts a new one.
    act('send', async () => {
      await messaging('manual_reply', { conversationId, channel: conversation.channel, text, requestId: draft.id });
      setDraft({ text: '', id: newRequestId() });
    });
  };
  const { canExport, canBroadcast } = dashboardPermissions(overview);
  const exportAs = format =>
    act(`export-${format}`, () =>
      exportChat(conversationId, format, { lang: s.lang, business: overview.business.name }),
    );

  return (
    <article className="ld-thread">
      <header className="ld-thread-head">
        <button type="button" className="ld-icon-button ld-back" onClick={onBack} aria-label={s.t('back')}>
          <Icon name={s.ar ? 'arrow-right' : 'arrow-left'} size={20} />
        </button>
        <div className="ld-thread-title">
          <h2>
            <bdi>{name}</bdi>
          </h2>
          <p>
            <bdi dir="ltr" className="ld-num">
              {contact.channel === 'instagram' ? 'Instagram' : formatPhone(contact.number)}
            </bdi>{' '}
            <QualificationChip s={s} status={contact.status} />
            {contact.optout && <span className="ld-chip is-coral">{s.t('optedOut')}</span>}
          </p>
        </div>
        <div className="ld-thread-actions">
          {/* One switch per chat: on, Layla replies here; off, the team does. A refusal moves it back and says why. */}
          {!disconnected && (
            <LaylaSwitch
              s={s}
              on={!takeover}
              channel={conversation.channel}
              label={!takeover ? s.t('laylaHere') : s.t('youHere')}
              disabled={!!busy || (takeover && contact.optout)}
              onToggle={async next => {
                await dashboard(next ? 'return_handoff' : 'takeover_handoff', {
                  conversationId,
                  expectedVersion: handoff.version,
                });
                await thread.refresh({ quiet: true });
                onChanged();
              }}
            />
          )}
          <button
            type="button"
            className="ld-button ld-quiet ld-details-toggle"
            aria-expanded={details}
            aria-controls="ld-details"
            onClick={() => showDetails(!details)}
          >
            {s.t('details')}
          </button>
          {canExport && (
            <details className="ld-menu">
              <summary className="ld-icon-button" aria-label={s.t('chatOptions')}>
                <Icon name="more" size={20} />
              </summary>
              <div className="ld-menu-list">
                <button type="button" onClick={() => exportAs('csv')} disabled={!!busy}>
                  {s.t('exportCsv')}
                </button>
                <button type="button" onClick={() => exportAs('pdf')} disabled={!!busy}>
                  {s.t('exportPdf')}
                </button>
              </div>
            </details>
          )}
        </div>
        {/* While Layla replies the switch says it all; once stopped, say why (the owner, a reply from the WhatsApp app, a flood). */}
        {(takeover || disconnected) && (
          <p className="ld-handoff" role="status">
            {disconnected ? s.t('earlierChatHelp') : handoffReason(handoff.reason, s.ar)}
          </p>
        )}
      </header>
      <ol
        className="ld-messages"
        ref={scroller}
        tabIndex={0}
        aria-live="polite"
        aria-relevant="additions"
        onScroll={e => {
          const el = e.currentTarget;
          stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
        }}
      >
        {olderCursor && (
          <li className="ld-day">
            <button type="button" className="ld-button ld-quiet" disabled={busy === 'earlier'} onClick={loadEarlier}>
              {s.t('loadEarlier')}
            </button>
          </li>
        )}
        {!messages.length && !olderCursor && (
          <li className="ld-day">
            <p className="ld-help">{s.t('emptyChat')}</p>
          </li>
        )}
        {messages.map((m, i) => (
          <React.Fragment key={m.id}>
            {(i === 0 || !sameDay(messages[i - 1].at, m.at, overview.timezone)) && (
              <li className="ld-day" aria-label={formatDay(m.at, s.lang, overview.timezone)}>
                <span aria-hidden="true">{formatDay(m.at, s.lang, overview.timezone)}</span>
              </li>
            )}
            <MessageBubble
              s={s}
              message={m}
              channel={contact.channel}
              clinical={clinical}
              timezone={overview.timezone}
            />
          </React.Fragment>
        ))}
      </ol>
      {error && (
        <p className="ld-inline-error" role="alert">
          {error}
        </p>
      )}
      <footer className="ld-composer">
        {disconnected ? (
          <p className="ld-help">{s.t('earlierChatComposer')}</p>
        ) : contact.optout ? (
          <p className="ld-help">{s.t('optedOutComposer')}</p>
        ) : windowOpen ? (
          <form onSubmit={send}>
            <label className="ld-visually-hidden" htmlFor="ld-reply">
              {s.t('composer', { name })}
            </label>
            <textarea
              id="ld-reply"
              rows={1}
              maxLength={1000}
              dir="auto"
              value={draft.text}
              placeholder={s.t('composer', { name })}
              onChange={e => setDraft({ text: e.target.value, id: newRequestId() })}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e);
              }}
            />
            <button type="submit" className="ld-button ld-primary" disabled={busy === 'send' || !draft.text.trim()}>
              {busy === 'send' ? s.t('sending') : s.t('send')}
            </button>
            <p className="ld-help">
              {takeover
                ? s.t('windowOpen', { time: formatDateTime(conversation.windowOpenUntil, s.lang, overview.timezone) })
                : s.t('replyPauses')}
            </p>
          </form>
        ) : (
          <WindowClosed
            key={conversationId}
            s={s}
            overview={overview}
            conversation={conversation}
            contact={contact}
            canBroadcast={canBroadcast}
            language={lastWords ? (/[\u0600-\u06ff]/.test(lastWords) ? 'ar' : 'en') : s.lang}
            onTemplate={setTemplateOpen}
            onSent={() => thread.refresh({ quiet: true })}
          />
        )}
      </footer>
      {details && (
        <aside
          id="ld-details"
          className="ld-details"
          aria-label={s.t('detailsTitle')}
          onKeyDown={e => e.key === 'Escape' && !e.defaultPrevented && showDetails(false)}
        >
          <div className="ld-details-head">
            <h3>{s.t('detailsTitle')}</h3>
            <button
              type="button"
              className="ld-close"
              onClick={() => showDetails(false)}
              aria-label={s.t('detailsClose')}
            >
              <Icon name="close" size={18} />
            </button>
          </div>
          <CapturedDetails
            s={s}
            contact={contact}
            qualification={data.qualification}
            conversationId={conversationId}
            channel={conversation.channel}
          />
          {hb?.overview && !hb.overview.readOnly && hb.overview.workspaceRole !== 'employee' && (
            <OffersPanel s={s} conversationId={conversationId} compact />
          )}
          <ChatOrders s={s} conversationId={conversationId} />
          <WorkContext s={s} conversationId={conversationId} />
        </aside>
      )}
      {templateOpen && canBroadcast && conversation.channel !== 'instagram' && (
        <Dialog s={s} title={s.t('sendTemplate')} onClose={() => setTemplateOpen(false)} wide>
          <CampaignWizard
            s={s}
            overview={overview}
            single={contact}
            preset={templateOpen === true ? undefined : templateOpen}
            onDone={() => {
              setTemplateOpen(false);
              thread.refresh({ quiet: true });
            }}
          />
        </Dialog>
      )}
    </article>
  );
}
