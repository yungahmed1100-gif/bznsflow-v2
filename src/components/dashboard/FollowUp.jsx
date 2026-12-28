import { useEffect, useRef, useState } from 'react';
import { dashboard } from '../../lib/dashboard/api';
import { browserTimezone } from '../../lib/dashboard/format';
import { pickFollowup } from '../../../config/layla-followup.js';
import { TemplateBody } from './TemplateBody';

/**
 * After the 24-hour window: one tap sends the approved "continue our conversation" template to this customer.
 * Until Meta has approved it, the same place submits it and checks on it. A customer without recorded consent
 * goes through the usual consent step (`onNeedsConsent`) instead.
 */
export function FollowUp({ s, overview, contact, language, onNeedsConsent, onSent }) {
  const [templates, setTemplates] = useState(null),
    [review, setReview] = useState(null),
    [busy, setBusy] = useState(false),
    [sent, setSent] = useState(false),
    [error, setError] = useState('');
  // A retry of the same send reuses its id, so a lost answer never sends twice.
  const requestId = useRef(crypto.randomUUID());
  const manager = overview.workspaceRole !== 'employee';
  useEffect(() => {
    // Once per chat: the parent remounts this with the conversation id.
    dashboard('templates')
      .then(r => setTemplates(r.templates))
      .catch(e => setError(s.reason(e.reason)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const template = pickFollowup(templates, language);
  const run = async task => {
    setBusy(true);
    setError('');
    try {
      await task();
    } catch (e) {
      setError(s.reason(e.reason));
    } finally {
      setBusy(false);
    }
  };
  const setUp = () =>
    run(async () => {
      const r = await dashboard('followup_template', {}, { timeout: 60000 });
      setTemplates(r.templates);
      setReview(r.review);
    });
  const send = () =>
    run(async () => {
      const args = { templateId: template.id, mapping: [], values: [], contactIds: [contact.id] };
      const preview = await dashboard('campaign_preview', args);
      if (!preview.eligible.length) return onNeedsConsent(template);
      await dashboard('campaign_create', {
        ...args,
        requestId: requestId.current,
        confirm: true,
        origin: 'chat',
        name: `${template.name} · ${contact.name}`.slice(0, 80),
        schedule: { mode: 'now', timezone: overview.timezone || browserTimezone() },
      });
      setSent(true);
      onSent();
    });

  if (sent) return <p role="status">{s.t('followupSent')}</p>;
  return (
    <div className="ld-followup">
      {template ? (
        <>
          <button type="button" className="ld-button ld-primary" onClick={send} disabled={busy}>
            {busy ? s.t('sending') : s.t('followupSend')}
          </button>
          <details className="ld-more-info">
            <summary>{s.t('followupPreview')}</summary>
            <TemplateBody template={template} />
            <p className="ld-help">{s.t('followupFee')}</p>
          </details>
        </>
      ) : templates && manager ? (
        <>
          <button type="button" className="ld-button ld-primary" onClick={setUp} disabled={busy}>
            {busy ? s.t('loading') : s.t(review ? 'followupCheck' : 'followupSetup')}
          </button>
          <p className="ld-help" role={review ? 'status' : undefined}>
            {s.t(review ? (review.rejected ? 'followupRejected' : 'followupPending') : 'followupSetupHelp')}
          </p>
        </>
      ) : null}
      {error && (
        <p className="ld-inline-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
