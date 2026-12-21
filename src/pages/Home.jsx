import React, { useState, useEffect } from 'react';
import { getStrings } from '../i18n';
import { initReveals } from '../lib/reveal';
import { scrollToElement, setScrollLocked } from '../lib/scroll/smoothScroll';
import { useLandingScroll, NAVBAR_HEIGHT } from '../hooks/useLandingScroll';
import { trackEvent } from '../lib/analytics';
import { useExitIntent } from '../hooks/useExitIntent';
import { useAccount } from '../hooks/useAccount';
import { WHATSAPP_URL, LANGUAGES } from '../lib/constants';
import { setCookie, COOKIE } from '../lib/cookies';
import { HOME_SEO, buildSchemas } from '../lib/schemas';
import { TIERS, TIERS_AR } from '../data/tiers';

// All sections are STATIC imports — they must be in the prerendered HTML for SEO.
// (Previously React.lazy behind <Suspense>, which rendered nothing during SSG.)
import { NavBar } from '../components/layout/NavBar';
import { HeroSection } from '../components/sections/HeroSection';
import { SolutionsSection } from '../components/sections/SolutionsSection';
import { ChatWidget } from '../components/chat/ChatWidget';
import { TiersSection } from '../components/sections/TiersSection';
import { AboutSection } from '../components/sections/AboutSection';
import { FAQSection } from '../components/sections/FAQSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { Footer } from '../components/layout/Footer';
import { StickyMobileCTA } from '../components/ui/StickyMobileCTA';
import { PlaybookModal } from '../components/ui/PlaybookModal';
import { auditPath } from '../lib/paths';
import { ValleyProvider } from '../components/hero/BlockValley';

// ─── Home page ───────────────────────────────────────────────────────────────
// `lang` is the locale of THIS prerendered route ('ar' at /, 'en' at /en).
export default function Home({ lang: routeLang = 'ar' }) {
  const lang = routeLang;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isScrolled, activeLink } = useLandingScroll();
  const [isChatOpen, setIsChatOpen] = useState(false);

  // The popup must never stack on top of another surface that already
  // owns the screen — two dialogs at once is a trap, not a prompt.
  const playbook = useExitIntent({ suppressed: isChatOpen || isMenuOpen });

  // Null until the session request answers, which is what the prerendered HTML
  // shows too — so the navbar hydrates without a mismatch and then fills in.
  const account = useAccount();

  const t = getStrings(lang);
  const activeTiers = lang === 'ar' ? TIERS_AR : TIERS;
  const seo = HOME_SEO[routeLang] || HOME_SEO.ar;
  const jsonLd = buildSchemas(t, routeLang);

  // ── Effects (all browser-only work lives here — never runs during SSG) ──────

  // Scroll reveals (single site-wide primitive). Re-runs on language switch.
  useEffect(() => initReveals(), [lang]);

  // ── Handlers ───────────────────────────────────────────────────────────────

  // Both languages are prerendered routes — switching = navigating.
  //
  // The choice is remembered in a strictly-necessary cookie, but deliberately
  // NOT acted on as a redirect. Googlebot sends no cookies and crawls from the
  // US, so a cookie-driven redirect on '/' or '/en' would serve the crawler a
  // different page than it asked for — the classic way a site loses its
  // hreflang pair from the index. The preference is for the account area to
  // read once accounts exist; the public routes stay deterministic.
  const setLanguage = code => {
    setCookie(COOKIE.LOCALE, code);
    // The crawlable anchor performs native navigation to the prerendered page.
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = '';
    setScrollLocked(false);
  };
  const openMenu = () => {
    setIsMenuOpen(true);
    document.body.style.overflow = 'hidden';
    setScrollLocked(true);
  };

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (!el) return;
    scrollToElement(el, NAVBAR_HEIGHT);
    closeMenu();
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <ValleyProvider>
      <NavBar
        t={t}
        lang={lang}
        isScrolled={isScrolled}
        onInk={!isScrolled}
        showThemeToggle
        isMenuOpen={isMenuOpen}
        activeLink={activeLink}
        LANGUAGES={LANGUAGES}
        account={account}
        onOpenMenu={openMenu}
        onCloseMenu={closeMenu}
        onSmoothScroll={handleSmoothScroll}
        onSetLanguage={setLanguage}
      />

      <main id="main-content" className="lp-page">
        <HeroSection t={t} auditHref={auditPath(lang)} trackEvent={trackEvent} />
        <div className="lp-sheets">
          <TiersSection t={t} tiers={activeTiers} lang={lang} trackEvent={trackEvent} />
          <TestimonialsSection lang={lang} />
          <AboutSection t={t} auditHref={auditPath(lang)} trackEvent={trackEvent} />
          <FAQSection t={t} lang={lang} trackEvent={trackEvent} />
          <SolutionsSection t={t} trackEvent={trackEvent} />
        </div>
      </main>

      <div className="lp-page">
        <Footer
          t={t}
          lang={lang}
          auditHref={auditPath(lang)}
          WHATSAPP_URL={WHATSAPP_URL}
          onSmoothScroll={handleSmoothScroll}
        />
      </div>

      <StickyMobileCTA t={t} auditHref={auditPath(lang)} trackEvent={trackEvent} />

      <ChatWidget t={t} lang={lang} trackEvent={trackEvent} onOpenChange={setIsChatOpen} />

      <PlaybookModal t={t} lang={lang} open={playbook.armed} onClose={playbook.dismiss} trackEvent={trackEvent} />
    </ValleyProvider>
  );
}
