import React, { useEffect, useState } from 'react';
import { loadBrief } from '../../lib/dashboard/website-brief';
import { inPlace } from '../../lib/plain-click';
import { Icon } from '../ui/Icon';

const LATER = 'ld-website-later',
  LATER_MS = 7 * 86400000;
const postponed = () => {
  try {
    return Date.now() - Number(localStorage.getItem(LATER)) < LATER_MS;
  } catch {
    return false;
  }
};

// Until an Ascend owner sends their first website brief, one line above each page says so and links to the Website tab.
// Chats stays clear of it, and the X puts it away for a week.
// Not shown to team members, who cannot send one.
export function WebsiteReminder({ s, account, onGo }) {
  const [pending, setPending] = useState(false),
    [later, setLater] = useState(postponed);
  useEffect(() => {
    // Ascend's free website; Apex holds everything Ascend has (2026-10-27).
    if (!['ascend', 'apex'].includes(account?.accessPlan)) return undefined;
    let live = true;
    loadBrief()
      .then(({ brief }) => live && setPending(!brief.version))
      .catch(() => live && setPending(false));
    return () => {
      live = false;
    };
  }, [account?.accessPlan]);
  if (!pending || later) return null;
  const putAway = () => {
    setLater(true);
    try {
      localStorage.setItem(LATER, String(Date.now()));
    } catch {
      // Private browsing without storage: it returns on the next page load.
    }
  };
  return (
    <section className="ld-reminder ld-website-reminder" aria-labelledby="ld-website-reminder">
      <h2 id="ld-website-reminder">
        {s.ar ? 'موقعك المجاني بانتظار تفاصيلك' : 'Your free website is waiting for your details'}
      </h2>
      <a href="?tab=website" onClick={inPlace(() => onGo('website'))}>
        {s.ar ? 'أرسل تفاصيل الموقع' : 'Send website details'}
      </a>
      <button
        type="button"
        className="ld-close"
        onClick={putAway}
        aria-label={s.ar ? 'إخفاء لأسبوع' : 'Hide for a week'}
      >
        <Icon name="close" size={18} />
      </button>
    </section>
  );
}
