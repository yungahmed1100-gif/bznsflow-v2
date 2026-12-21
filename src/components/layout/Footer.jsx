import React from 'react';
import { Icon } from '../ui/Icon';
import { MetaVerified } from '../ui/MetaVerified';
import { localePath } from '../../lib/paths';
import { SEO_UI } from '../../content/seo-pages/chrome';

// The buyer-intent pages, linked from every home page footer so none is an orphan.
const FOOTER_SERVICE_PAGES = [
  '/whatsapp-ai-assistant',
  '/instagram-ai-assistant',
  '/whatsapp-business-api',
  '/compare',
];
const FOOTER_COMPANY_PAGES = ['/pricing', '/industries', '/customers', '/about'];
// The guides and the free tool, linked from the home page so its authority reaches them (2026-12-21).
const FOOTER_GUIDE_PAGES = [
  '/guides/whatsapp-greeting-away-messages',
  '/guides/whatsapp-business-verification',
  '/guides/click-to-whatsapp-ads',
  '/guides/whatsapp-api-pricing-oman',
  '/guides/ramadan-eid-away-messages',
  '/guides/whatsapp-message-templates',
  '/whatsapp-link-generator',
  '/guides',
];

export function Footer({ t, lang, auditHref, WHATSAPP_URL, onSmoothScroll }) {
  const pageName = path => SEO_UI[lang === 'en' ? 'en' : 'ar'].pageNames[path];
  return (
    <>
      <footer className="footer" id="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#hero" className="nav-brand footer-nav-brand" onClick={e => onSmoothScroll(e, '#hero')}>
                <span className="brand-name">BznsFlow</span>
                <span className="brand-tagline">{t.nav_tagline}</span>
              </a>
              <p className="footer-desc">{t.footer_desc}</p>
              <div className="footer-social">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="WhatsApp"
                >
                  <Icon name="whatsapp" size={18} />
                </a>
              </div>
              <MetaVerified t={t} variant="footer" />
            </div>

            <div className="footer-col">
              <h3 className="footer-heading">{t.footer_nav_heading}</h3>
              <ul className="footer-links">
                <li>
                  <a href="#tiers" onClick={e => onSmoothScroll(e, '#tiers')}>
                    {t.tiers_label}
                  </a>
                </li>
                <li>
                  <a href="#about" onClick={e => onSmoothScroll(e, '#about')}>
                    {t.footer_nav_5}
                  </a>
                </li>
                <li>
                  <a href="#solutions" onClick={e => onSmoothScroll(e, '#solutions')}>
                    {t.footer_nav_2}
                  </a>
                </li>
                {FOOTER_COMPANY_PAGES.map(path => (
                  <li key={path}>
                    <a href={localePath(lang, path)}>{pageName(path)}</a>
                  </li>
                ))}
                <li>
                  <a href={localePath(lang, '/services')}>{lang === 'en' ? 'Service Scope' : 'نطاق الخدمات'}</a>
                </li>
                <li>
                  <a href={localePath(lang, '/contact')}>
                    {lang === 'en' ? 'Company & Contact' : 'عن الشركة والتواصل'}
                  </a>
                </li>
                <li>
                  <a href={localePath(lang, '/support')}>{lang === 'en' ? 'Help & Support' : 'المساعدة والدعم'}</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-heading">{t.footer_services_heading}</h3>
              <ul className="footer-links">
                {FOOTER_SERVICE_PAGES.map(path => (
                  <li key={path}>
                    <a href={localePath(lang, path)}>{pageName(path)}</a>
                  </li>
                ))}
                <li>
                  <a href="#solutions" onClick={e => onSmoothScroll(e, '#solutions')}>
                    {t.footer_nav_2}
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-heading">{t.footer_guides_heading}</h3>
              <ul className="footer-links">
                {FOOTER_GUIDE_PAGES.map(path => (
                  <li key={path}>
                    <a href={localePath(lang, path)}>{pageName(path)}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-heading">{t.footer_contact_heading}</h3>
              <ul className="footer-contact">
                <li>
                  <Icon name="location" size={15} />
                  <span>{t.about_location}</span>
                </li>
                <li>
                  <Icon name="whatsapp" size={15} />
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    +20 103 675 5930
                  </a>
                </li>
                <li>
                  <Icon name="mail" size={15} />
                  <a href="mailto:ahmed@bznsflowai.com">ahmed@bznsflowai.com</a>
                </li>
                <li>
                  <Icon name="calendar" size={15} />
                  <a href={auditHref}>{t.footer_book}</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copy">{t.footer_copy.replace(/©\s*\d{4}/, `© ${new Date().getFullYear()}`)}</p>
            <nav className="footer-legal" aria-label={lang === 'en' ? 'Policies' : 'السياسات'}>
              <a href={localePath(lang, '/privacy')}>{t.footer_privacy}</a>
              <a href={localePath(lang, '/refund')}>{lang === 'en' ? 'Refund Policy' : 'سياسة الاسترداد'}</a>
              <a href={localePath(lang, '/terms')}>{lang === 'en' ? 'Terms of Service' : 'شروط الخدمة'}</a>
            </nav>
          </div>
        </div>
      </footer>

      <div className="whatsapp-float" id="whatsappFloat" style={{ opacity: 1, transform: 'translateY(0)' }}>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <div className="whatsapp-tooltip">{t.wa_tooltip}</div>
          <div className="whatsapp-icon">
            <Icon name="whatsapp" size={28} />
          </div>
        </a>
      </div>
    </>
  );
}
