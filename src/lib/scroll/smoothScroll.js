/**
 * Smooth, inertial wheel scrolling for the landing page (Lenis), loaded after
 * hydration so it never delays first paint. Touch keeps the native scroll,
 * which phones already make smooth; reduced motion keeps everything native.
 *
 * Lenis drives the real document scroll, so scroll events, IntersectionObserver
 * and position: sticky keep working unchanged.
 */

import { prefersReducedMotion } from '../reduced-motion.js';

let lenis = null;

/** @returns {Promise<() => void>} cleanup */
export async function initSmoothScroll() {
  if (prefersReducedMotion()) return () => {};
  const { default: Lenis } = await import('lenis');
  lenis = new Lenis({
    lerp: 0.09, // how much of the remaining distance each frame covers: soft, not floaty
    wheelMultiplier: 0.9,
    autoRaf: true,
    allowNestedScroll: true, // the chat panel and menus scroll on their own
    prevent: node => node.closest?.('[data-lenis-prevent], [role="dialog"]') != null,
  });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

/**
 * Scroll to an element, eased when smooth scrolling runs.
 * @param {Element} el @param {number} offset pixels to keep clear above it when scrolling natively
 */
export function scrollToElement(el, offset) {
  if (lenis) {
    // Lenis already honours the root's scroll-padding-top (the navbar height).
    lenis.scrollTo(el, { duration: 1.2, easing: t => 1 - Math.pow(1 - t, 4) });
    return;
  }
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
}

/** Freeze or release scrolling while an overlay owns the screen. */
export function setScrollLocked(locked) {
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}
