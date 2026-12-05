import React from 'react';
import { Icon } from '../ui/Icon';
import { waLink } from '../../lib/whatsapp';

// The menu of tech solutions — BznsFlow as a "business in a box" tech company.
// The AI front office is one solution among websites, CRM, automation, apps, etc.
// Tones follow the site's colour meanings: reaching customers blue, running the
// business green, bringing customers back orange, things we build yellow.
const SOLUTIONS = [
  { key: 'sol_1', icon: 'target', tone: 'blue' },
  { key: 'sol_2', icon: 'globe', tone: 'yellow' },
  { key: 'sol_3', icon: 'bar-chart', tone: 'green' },
  { key: 'sol_4', icon: 'link', tone: 'green' },
  { key: 'sol_5', icon: 'repeat', tone: 'orange' },
  { key: 'sol_6', icon: 'smartphone', tone: 'yellow' },
  { key: 'sol_7', icon: 'star', tone: 'orange' },
  { key: 'sol_8', icon: 'mail', tone: 'blue' },
];

export function SolutionsSection({ t, trackEvent }) {
  return (
    <section className="section" id="solutions">
      <div className="container">
        <h2 className="section-title" data-reveal dangerouslySetInnerHTML={{ __html: t.sol_title }} />
        <p className="section-subtitle" data-reveal>
          {t.sol_sub}
        </p>

        <div className="solutions-grid">
          {SOLUTIONS.map(({ key, icon, tone }) => (
            <div key={key} className="solution-tile" data-tone={tone} data-reveal>
              <span className="solution-emoji" aria-hidden="true">
                <Icon name={icon} size={26} strokeWidth={1.8} />
              </span>
              <h3 className="solution-tile-title">{t[`${key}_title`]}</h3>
              <p className="solution-tile-desc">{t[`${key}_desc`]}</p>
            </div>
          ))}
        </div>

        <div className="solutions-cta" data-reveal>
          <a
            href={waLink(t.wa_msg_solutions)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-large"
            onClick={() => trackEvent?.('WhatsAppClick', { source: 'solutions' })}
          >
            <Icon name="whatsapp" size={20} />
            <span>{t.sol_cta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
