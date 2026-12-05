import React, { useState, useRef } from 'react';
import logoImg from '../../assets/logo_bznsflow.png';
import { Icon } from '../ui/Icon';
import { ThemeToggle } from '../ui/ThemeToggle';
import { dashboardPath, homePath, localePath, signInPath } from '../../lib/paths';
import { isPlainClick } from '../../lib/plain-click';

/**
 * What to call someone in a slot two words wide.
 *
 * The first given name, because "Ahmed" is what a person recognises as
 * themselves and a full name would be truncated to the same thing anyway. An
 * account that signed in through a provider can reach the page before its
 * profile is filled in, so the address is the fallback rather than nothing.
 */
function shortName(account) {
  const full = String(account?.name || '').trim();
  if (full) return full.split(/\s+/)[0];
  return String(account?.email || '').split('@')[0];
}

export function NavBar({
  t,
  lang,
  isScrolled,
  onInk = false,
  showThemeToggle = false,
  isMenuOpen,
  activeLink,
  LANGUAGES,
  account,
  onOpenMenu,
  onCloseMenu,
  onSmoothScroll,
  onSetLanguage,
}) {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langToggleRef = useRef(null);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const accountToggleRef = useRef(null);

  const closeLang = () => setIsLangOpen(false);
  const handleLangSelect = code => {
    onSetLanguage(code);
    closeLang();
    langToggleRef.current?.focus();
  };
  // Close the menu (and restore focus) on Escape, or when focus leaves the group.
  const handleLangKeyDown = e => {
    if (e.key === 'Escape') {
      closeLang();
      langToggleRef.current?.focus();
    }
  };
  const handleLangBlur = e => {
    if (!e.currentTarget.contains(e.relatedTarget)) closeLang();
  };
  // The account menu behaves the same way.
  const closeAccount = () => setIsAccountOpen(false);
  const handleAccountKeyDown = e => {
    if (e.key === 'Escape') {
      closeAccount();
      accountToggleRef.current?.focus();
    }
  };
  const handleAccountBlur = e => {
    if (!e.currentTarget.contains(e.relatedTarget)) closeAccount();
  };

  // Sign out needs the CSRF token, which only GET /api/auth-session hands out. Whatever the
  // answer, reload: the server has cleared the session cookie, or the next page shows who is
  // still signed in (the same assumption as SignIn.jsx).
  const signOut = async () => {
    setIsSigningOut(true);
    try {
      const session = await fetch('/api/auth-session', { credentials: 'same-origin', cache: 'no-store' }).then(r =>
        r.json(),
      );
      await fetch('/api/auth-session', {
        method: 'DELETE',
        credentials: 'same-origin',
        headers: { 'x-csrf-token': session?.csrfToken || '' },
        signal: AbortSignal.timeout(10000),
      });
    } catch {
      /* reload either way */
    }
    window.location.assign(homePath(lang));
  };

  // Signed out: the sign-in page. Signed in, the name opens a menu with Settings and Sign out.
  // An employee's workspace has no Settings tab, so their menu opens the workspace itself.
  const accountHref = signInPath(lang);
  const employee = account?.workspaceRole === 'employee';
  const workspaceLink = employee
    ? { href: dashboardPath(lang), icon: 'home', label: t.nav_workspace }
    : { href: dashboardPath(lang, { tab: 'settings' }), icon: 'settings', label: t.nav_settings };
  const name = account ? shortName(account) : '';
  const initial = name ? Array.from(name)[0].toLocaleUpperCase(lang) : '';

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        {t.skip_to_content || 'Skip to main content'}
      </a>
      {/* Home writes --scroll-progress (0..1) straight onto this element. */}
      <div className="scroll-progress" aria-hidden="true" />

      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}${onInk && !isMenuOpen ? ' on-ink' : ''}`} id="navbar">
        <div className="nav-container">
          <a href="#hero" className="nav-brand" onClick={e => onSmoothScroll(e, '#hero')}>
            <img src={logoImg} alt="BznsFlow" className="nav-logo" width="120" height="120" />
            <div className="brand-text">
              <span className="brand-name">BznsFlow</span>
              <span className="brand-tagline">{t.nav_tagline}</span>
            </div>
          </a>

          {showThemeToggle && <ThemeToggle label={t.theme_dark_label} />}

          <button
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={isMenuOpen ? onCloseMenu : onOpenMenu}
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
          >
            <span />
            <span />
            <span />
          </button>

          <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`} id="navLinks">
            {account && (
              <li>
                <a className="nav-link" href={localePath(lang, '/mcp')}>
                  {lang === 'ar' ? 'اتصالات الذكاء الاصطناعي' : 'AI Connections'}
                </a>
              </li>
            )}
            {account?.email?.trim().toLowerCase() === 'ahmed@bznsflowai.com' && (
              <li>
                <a className="nav-link" href={localePath(lang, '/owner')}>
                  {lang === 'ar' ? 'لوحة الإدارة' : 'Admin dashboard'}
                </a>
              </li>
            )}
            <li>
              <a
                href="#tiers"
                className={`nav-link ${activeLink === 'tiers' ? 'active' : ''}`}
                onClick={e => onSmoothScroll(e, '#tiers')}
              >
                {t.tiers_label}
              </a>
            </li>
            <li>
              <a
                href="#about"
                className={`nav-link ${activeLink === 'about' ? 'active' : ''}`}
                onClick={e => onSmoothScroll(e, '#about')}
              >
                {t.nav_about}
              </a>
            </li>
            <li>
              <a
                href="#solutions"
                className={`nav-link ${activeLink === 'solutions' ? 'active' : ''}`}
                onClick={e => onSmoothScroll(e, '#solutions')}
              >
                {t.nav_solution}
              </a>
            </li>
            {/* Real pages, not anchors: the pricing and industry pages answer the
                questions people search for, and the nav is their strongest link. */}
            <li>
              <a href={localePath(lang, '/pricing')} className="nav-link">
                {t.nav_pricing}
              </a>
            </li>
            <li>
              <a href={localePath(lang, '/industries')} className="nav-link">
                {t.nav_industries}
              </a>
            </li>

            <li
              className={`lang-selector ${isLangOpen ? 'open' : ''}`}
              onKeyDown={handleLangKeyDown}
              onBlur={handleLangBlur}
            >
              <button
                ref={langToggleRef}
                type="button"
                className="lang-toggle"
                aria-haspopup="true"
                aria-expanded={isLangOpen}
                aria-label={t.lang_label || 'Choose language'}
                onClick={() => setIsLangOpen(o => !o)}
              >
                <Icon name="globe" size={15} aria-hidden="true" />
                <span className="lang-toggle-code">{LANGUAGES.find(l => l.code === lang)?.code2 || 'EN'}</span>
                <Icon name="chevron-down" size={13} className="dropdown-arrow" aria-hidden="true" />
              </button>
              <div className="lang-menu" role="menu">
                {LANGUAGES.map(l => (
                  <a
                    key={l.code}
                    href={homePath(l.code)}
                    hrefLang={l.code}
                    role="menuitemradio"
                    aria-checked={lang === l.code}
                    className={`lang-item ${lang === l.code ? 'active' : ''}`}
                    onClick={e => {
                      if (!isPlainClick(e)) return;
                      handleLangSelect(l.code);
                    }}
                    title={l.label}
                    aria-label={l.label}
                  >
                    <span className="lang-code" aria-hidden="true">
                      {l.code2}
                    </span>
                    <span className="label">{l.label}</span>
                  </a>
                ))}
              </div>
            </li>

            <li>
              {/* Internal route, so no target/rel — and a plain <a> rather than a
                  <Link>, because every page here is prerendered and the rest of
                  the cross-page navigation on this site works the same way. */}
              {name ? (
                /* Signed in: the person's own name, not an invitation to do
                   again what they have already done. It opens the account menu;
                   the accessible name says so, because "Ahmed" on its own tells a
                   screen-reader user nothing about what the control does. */
                <div
                  className={`account-selector ${isAccountOpen ? 'open' : ''}`}
                  onKeyDown={handleAccountKeyDown}
                  onBlur={handleAccountBlur}
                >
                  <button
                    ref={accountToggleRef}
                    type="button"
                    className="nav-link nav-account"
                    aria-haspopup="true"
                    aria-expanded={isAccountOpen}
                    aria-label={`${t.nav_account}: ${name}`}
                    onClick={() => setIsAccountOpen(o => !o)}
                  >
                    <span className="nav-account-mark" aria-hidden="true">
                      {initial}
                    </span>
                    {/* bdi, so a Latin name keeps its own direction inside the
                        Arabic bar rather than being reordered around it. */}
                    <bdi className="nav-account-name">{name}</bdi>
                    <Icon name="chevron-down" size={13} className="dropdown-arrow" aria-hidden="true" />
                  </button>
                  <div className="account-menu" role="menu" aria-label={t.nav_account}>
                    {account.email && <bdi className="account-menu-email">{account.email}</bdi>}
                    <a href={workspaceLink.href} role="menuitem" className="lang-item account-item">
                      <Icon name={workspaceLink.icon} size={16} aria-hidden="true" />
                      <span>{workspaceLink.label}</span>
                    </a>
                    <button
                      type="button"
                      role="menuitem"
                      className="lang-item account-item account-signout"
                      disabled={isSigningOut}
                      onClick={signOut}
                    >
                      <Icon name="log-out" size={16} aria-hidden="true" />
                      <span>{t.auth_signout}</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* A text link, not a filled button. Sign-in serves people who
                   already bought; making it the loudest control on a marketing
                   page put it above both actions that actually convert. */
                <a href={accountHref} className="nav-link nav-cta">
                  {t.nav_signin}
                </a>
              )}
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
