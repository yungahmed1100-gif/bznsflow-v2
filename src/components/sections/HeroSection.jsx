import React from 'react';
import { Icon } from '../ui/Icon';
import { MetaVerified } from '../ui/MetaVerified';
import { waLink } from '../../lib/whatsapp';
import { useValley } from '../hero/BlockValley';

/**
 * The first viewport: a window onto the Block Valley. Holding the audit button
 * files the blocks in view into ledger stacks — scattered inquiries, ordered.
 */
export function HeroSection({ t, trackEvent, auditHref }) {
  const { setOrder } = useValley();
  const file = () => setOrder(true);
  const release = () => setOrder(false);

  return (
    <section className="lp-hero" id="hero" data-valley-window>
      <div className="container lp-hero-inner">
        <h1 className="lp-hero-title" dangerouslySetInnerHTML={{ __html: t.hero_headline }} />
        <p className="lp-hero-sub">{t.hero_sub}</p>

        <div className="lp-hero-ctas">
          <a
            href={auditHref}
            className="lp-btn lp-btn--paper"
            onClick={() => trackEvent('HeroCallClick')}
            onPointerEnter={file}
            onPointerLeave={release}
            onFocus={file}
            onBlur={release}
          >
            <Icon name="calendar" size={20} />
            <span>{t.hero_cta_primary}</span>
          </a>
          <a
            href={waLink(t.wa_msg_hero)}
            target="_blank"
            rel="noopener noreferrer"
            className="lp-btn lp-btn--line"
            onClick={() => trackEvent('WhatsAppClick', { source: 'hero' })}
          >
            <Icon name="whatsapp" size={18} />
            <span>{t.wa_cta}</span>
          </a>
        </div>

        <p className="lp-hero-caption">{t.hero_badge}</p>
        <MetaVerified t={t} variant="hero" />
      </div>
    </section>
  );
}
