import { useEffect, useState } from 'react';
import { initSmoothScroll } from '../lib/scroll/smoothScroll.js';

const NAVBAR_HEIGHT = 72;
const SECTION_LEAD = 80; // a section counts as current a little before it reaches the navbar
const SCROLLED_AFTER = 20;

/**
 * The landing page's scroll state: whether the page has left the top, which
 * section is current (for the navbar), and the progress bar. Work runs at most
 * once a frame, and the progress bar is written straight to the DOM, because
 * as React state it re-rendered the whole page on every frame. Also starts
 * smooth wheel scrolling once the page is interactive.
 * @returns {{ isScrolled: boolean, activeLink: string }}
 */
export function useLandingScroll() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const bar = document.querySelector('.scroll-progress');
    let frame = 0;

    const measure = () => {
      frame = 0;
      const y = window.scrollY;
      setIsScrolled(y > SCROLLED_AFTER);
      const scrollable = document.body.scrollHeight - window.innerHeight;
      bar?.style.setProperty('--scroll-progress', scrollable > 0 ? y / scrollable : 0);
      const current = sections.find(section => {
        const top = section.offsetTop - NAVBAR_HEIGHT - SECTION_LEAD;
        return y >= top && y < top + section.offsetHeight;
      });
      setActiveLink(current ? current.id : '');
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    measure();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    let cleanup = () => {};
    let cancelled = false;
    initSmoothScroll()
      .then(fn => (cancelled ? fn() : (cleanup = fn)))
      .catch(() => {}); // native scrolling is the fallback
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return { isScrolled, activeLink };
}

export { NAVBAR_HEIGHT };
