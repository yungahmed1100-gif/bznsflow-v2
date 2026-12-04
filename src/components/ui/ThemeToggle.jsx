import { useRef } from 'react';
import { changeTheme, useTheme } from '../../lib/theme';
import { prefersReducedMotion } from '../../lib/reduced-motion';
import { ThemeToggleArt } from './ThemeToggleArt';

/** The knob squashes as it sets off and settles as it lands. */
const SQUASH = [
  { transform: 'scale(1, 1)' },
  { transform: 'scale(1.16, 0.88)', offset: 0.35 },
  { transform: 'scale(0.97, 1.03)', offset: 0.7 },
  { transform: 'scale(1, 1)' },
];
const SQUASH_TIMING = { duration: 480, easing: 'cubic-bezier(0.3, 0, 0.2, 1)' };

/**
 * Day and night switch for the landing page. The look follows <html data-theme>
 * through CSS, so it is right on first paint; aria-checked follows after hydration.
 * @param {{ label: string }} props label: accessible name, e.g. "Dark theme"
 */
export function ThemeToggle({ label }) {
  const isDark = useTheme() === 'dark';
  const knobRef = useRef(null);
  const squash = useRef(null);

  const onClick = e => {
    squash.current?.cancel();
    if (!prefersReducedMotion()) squash.current = knobRef.current?.animate(SQUASH, SQUASH_TIMING);
    changeTheme(isDark ? 'light' : 'dark', e.currentTarget);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      className="theme-toggle"
      onClick={onClick}
    >
      <ThemeToggleArt ref={knobRef} />
    </button>
  );
}
