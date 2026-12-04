import { useSyncExternalStore } from 'react';
import { prefersReducedMotion } from './reduced-motion.js';

/**
 * Landing theme: 'dark' (the ink valley, the default) or 'light' (the daylight
 * valley). It lives on <html data-theme>, which the head script in
 * document-scripts.js sets from storage before first paint, so CSS is right
 * before React hydrates. No attribute means dark.
 */

const STORAGE_KEY = 'bf-theme';
const listeners = new Set();

/** @returns {'dark' | 'light'} */
export function getTheme() {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

/**
 * @param {'dark' | 'light'} theme
 * @param {{ instant?: boolean }} [options] instant: skip the eased change (a view transition is animating it)
 */
export function setTheme(theme, options = {}) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* private mode: the choice lasts for this page only */
  }
  listeners.forEach(fn => fn(next, options));
}

let reveal = null;

/**
 * Change theme with a feathered circle opening from `origin` where the browser
 * has view transitions (theme-toggle.css); elsewhere the CSS and the valley
 * ease on their own. A second change mid-reveal skips the first, so the final
 * state is always the latest choice.
 * @param {'dark' | 'light'} next
 * @param {Element} origin the control the change came from
 */
export function changeTheme(next, origin) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    setTheme(next);
    return;
  }
  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 80;
  const html = document.documentElement;
  html.style.setProperty('--vt-x', `${x}px`);
  html.style.setProperty('--vt-y', `${y}px`);
  html.style.setProperty('--vt-r', `${radius}px`);

  reveal?.skipTransition();
  html.classList.add('is-theme-revealing');
  const current = document.startViewTransition(() => setTheme(next, { instant: true }));
  reveal = current;
  current.finished.finally(() => {
    if (reveal !== current) return; // a newer change owns the class now
    reveal = null;
    html.classList.remove('is-theme-revealing');
  });
}

/** @param {(theme: 'dark' | 'light', options: { instant?: boolean }) => void} fn @returns {() => void} unsubscribe */
export function subscribeTheme(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** The current theme; the prerender and hydration pass see 'dark'. */
export function useTheme() {
  return useSyncExternalStore(subscribeTheme, getTheme, () => 'dark');
}
