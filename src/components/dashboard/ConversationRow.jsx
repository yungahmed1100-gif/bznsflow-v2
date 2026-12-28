import { formatPhone } from '../../lib/dashboard/phone';
import { initials, listTimestamp } from '../../lib/dashboard/format';
import { SharedLabel, sharedKind } from './SharedMessage';
import { StatusTicks, QualificationChip } from './Badges';
import { mediaLabel } from './MessageBubble';

/** The customer wrote last and nobody has answered. */
export const waits = item => item.lastMessage?.direction === 'in' && !item.optout && !item.earlier;

// Nearly every chat is new or in progress, so on the list those say nothing; the chat itself still shows them.
const QUIET_STATUS = new Set(['new', 'in_progress']);

/** One chat in the list: who, the last message, and only the marks that ask for something. */
export function ConversationRow({ s, item, selected, bothChannels, timezone, onSelect }) {
  return (
    <li>
      <button
        type="button"
        className={`ld-conversation ${waits(item) ? 'is-waiting' : ''}`}
        aria-current={selected ? 'true' : undefined}
        onClick={() => onSelect(item.id)}
      >
        <span className="ld-avatar" aria-hidden="true">
          {initials(item.contact.name)}
        </span>
        <span className="ld-conversation-main">
          <span className="ld-conversation-top">
            <bdi className="ld-name">
              {item.contact.nameSource === 'number' ? formatPhone(item.contact.number) : item.contact.name}
            </bdi>
            <time className="ld-num">
              {item.lastMessage ? listTimestamp(item.lastMessage.at, s.lang, timezone) : ''}
            </time>
          </span>
          <span className="ld-conversation-bottom">
            {item.lastMessage && item.lastMessage.direction !== 'in' && (
              <StatusTicks s={s} status={item.lastMessage.status} channel={item.contact.channel} />
            )}
            {item.lastMessage?.direction === 'template' && (
              <span className="ld-preview-label">{s.t('broadcastLabel')} ·</span>
            )}
            {item.lastMessage?.media && (
              <span className="ld-preview-label">
                {mediaLabel(s, item.lastMessage.media)}
                {item.lastMessage.text ? ' ·' : ''}
              </span>
            )}
            <SharedLabel s={s} message={item.lastMessage} />
            <span className="ld-preview" dir="auto">
              {sharedKind(item.lastMessage) === 'unsupported'
                ? ''
                : (item.lastMessage?.text ?? (item.lastMessage ? s.t('textExpired') : ''))}
            </span>
          </span>
          <span className="ld-conversation-tags">
            {waits(item) && <span className="ld-chip is-orange">{s.t('waitingMark')}</span>}
            {bothChannels && (
              <span className="ld-chip is-blue">{item.channel === 'instagram' ? 'Instagram' : 'WhatsApp'}</span>
            )}
            {item.earlier && <span className="ld-chip is-muted">{s.t('earlierChat')}</span>}
            {item.takeover && !item.earlier && <span className="ld-chip is-ink">{s.t('handling')}</span>}
            {item.optout && <span className="ld-chip is-coral">{s.t('optedOut')}</span>}
            {!QUIET_STATUS.has(item.contact.status) && <QualificationChip s={s} status={item.contact.status} />}
          </span>
        </span>
      </button>
    </li>
  );
}
