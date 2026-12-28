import React from 'react';
import { isLegacyPlaceholder } from '../../../config/shared-message.js';

const URL_PART = /(https?:\/\/[^\s<>"]+)/gi;
const TRAILING = /[.,;:!?؟،)\]}'»]+$/;
const PHONE_LINE = /^\+?\d[\d\s().-]{6,}$/;
const EMAIL_LINE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Message text with its web links open in a new tab. Only http(s) ever becomes a link. */
export function LinkedText({ text }) {
  return String(text ?? '')
    .split(URL_PART)
    .map((part, i) => {
      if (i % 2 === 0) return part;
      const url = part.replace(TRAILING, '');
      return (
        <React.Fragment key={i}>
          <a className="ld-link" href={url} target="_blank" rel="noopener noreferrer nofollow">
            <bdi dir="ltr">{url}</bdi>
          </a>
          {part.slice(url.length)}
        </React.Fragment>
      );
    });
}

/** The kind of thing a customer shared, or null. Rows from before their content was kept count as not received. */
export const sharedKind = message =>
  message?.shared || (message?.direction === 'in' && isLegacyPlaceholder(message.text) ? 'unsupported' : null);

function ContactLine({ line }) {
  const href = PHONE_LINE.test(line)
    ? `tel:${line.replace(/[^\d+]/g, '')}`
    : EMAIL_LINE.test(line)
      ? `mailto:${line}`
      : null;
  return href ? (
    <a className="ld-link" href={href}>
      <bdi dir="ltr">{line}</bdi>
    </a>
  ) : (
    line
  );
}

/** A location, contact card, order, form or shared post: what it is, then its content with working links. */
export function SharedMessage({ s, message }) {
  const kind = sharedKind(message);
  return (
    <>
      <span className="ld-chip">{s.t(`shared_${kind}`)}</span>
      {kind === 'unsupported' ? (
        <p className="ld-help">{s.t(message.shared ? 'sharedUnsupportedHelp' : 'sharedLegacyHelp')}</p>
      ) : (
        <p dir="auto">
          {kind === 'contact' ? (
            message.text.split('\n').map((line, i) => (
              <React.Fragment key={i}>
                {i > 0 && '\n'}
                <ContactLine line={line} />
              </React.Fragment>
            ))
          ) : (
            <LinkedText text={message.text} />
          )}
        </p>
      )}
    </>
  );
}

/** The same, as the short label before a chat's preview in the list. */
export function SharedLabel({ s, message }) {
  const kind = sharedKind(message);
  return kind ? (
    <span className="ld-preview-label">
      {s.t(`shared_${kind}`)}
      {kind === 'unsupported' ? '' : ' ·'}
    </span>
  ) : null;
}
