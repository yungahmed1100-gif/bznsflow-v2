import { useState } from 'react';
import { formatDateTime } from '../../lib/dashboard/format';
import { FollowUp } from './FollowUp';
import { Icon } from '../ui/Icon';

const HIDDEN = 'ld-window-hidden';
const remembered = () => {
  try {
    return sessionStorage.getItem(HIDDEN) === '1';
  } catch {
    return false;
  }
};

/**
 * In place of the reply box once WhatsApp's 24 hours have passed: one line, the next step, and an X that folds it
 * to a single button so the messages keep the screen. The choice holds for every chat until the browser tab closes.
 */
export function WindowClosed({ s, overview, conversation, contact, canBroadcast, language, onTemplate, onSent }) {
  const [hidden, setHidden] = useState(remembered);
  const fold = next => {
    setHidden(next);
    try {
      sessionStorage.setItem(HIDDEN, next ? '1' : '');
    } catch {
      // Private browsing without storage: the choice lasts for this chat only.
    }
  };
  const time = formatDateTime(conversation.windowOpenUntil, s.lang, overview.timezone);
  const canSend = canBroadcast && conversation.channel !== 'instagram';
  if (hidden)
    return (
      <button type="button" className="ld-window-reopen" onClick={() => fold(false)}>
        <span>{s.t('windowShort', { time })}</span>
        <strong>{s.t('windowReopen')}</strong>
      </button>
    );
  return (
    <div className="ld-window-closed">
      <div className="ld-window-line">
        <p>{s.t('windowShort', { time })}</p>
        <details className="ld-more-info">
          <summary>{s.t('windowWhy')}</summary>
          <p>{s.t(canSend ? 'windowClosed' : 'windowClosedWait', { time })}</p>
        </details>
        <button type="button" className="ld-close" onClick={() => fold(true)} aria-label={s.t('windowHide')}>
          <Icon name="close" size={18} />
        </button>
      </div>
      {canSend && (
        <div className="ld-window-actions">
          {overview.broadcastEnabled && (
            <FollowUp
              s={s}
              overview={overview}
              contact={contact}
              language={language}
              onNeedsConsent={onTemplate}
              onSent={onSent}
            />
          )}
          <button
            type="button"
            className="ld-button"
            onClick={() => onTemplate(true)}
            disabled={!overview.broadcastEnabled}
          >
            {s.t('sendTemplate')}
          </button>
          {!overview.broadcastEnabled && <p className="ld-help">{s.t('broadcastUnavailable')}</p>}
        </div>
      )}
    </div>
  );
}
