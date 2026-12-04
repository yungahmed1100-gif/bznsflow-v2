import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { getTheme, subscribeTheme } from '../../lib/theme';
import { prefersReducedMotion } from '../../lib/reduced-motion';

/**
 * The fixed WebGL valley behind the hero (and the closing section).
 *
 * The prerendered HTML is a plain field in the theme's ground colour; three.js loads
 * after hydration only when the device can afford it and motion is welcome.
 * Everything here is decoration: aria-hidden, and the page reads fully without it.
 */

const ValleyContext = createContext({ setOrder: () => {} });

/** Call-to-action hover: file the blocks in view into stacks. */
export const useValley = () => useContext(ValleyContext);

function canRunValley() {
  if (typeof window === 'undefined') return false;
  if (prefersReducedMotion()) return false;
  if (navigator.connection?.saveData) return false;
  if ((navigator.hardwareConcurrency || 8) <= 2) return false;
  if ((navigator.deviceMemory || 8) <= 2) return false;
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

export function ValleyProvider({ children }) {
  const canvasRef = useRef(null);
  const valleyRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!canRunValley()) return undefined;
    let disposed = false;
    const cleanups = [];
    const lite = window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;

    const boot = async () => {
      const { createValley } = await import('../../lib/valley/scene.js');
      if (disposed || !canvasRef.current) return;
      const valley = createValley(canvasRef.current, {
        lite,
        theme: getTheme(),
        onReady: () => setReady(true),
      });
      valleyRef.current = valley;

      const visible = new Set();
      const sync = () => (visible.size && !document.hidden ? valley.start() : valley.stop());
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        sync();
      });
      document.querySelectorAll('[data-valley-window]').forEach(el => io.observe(el));

      const onScroll = () => valley.setScroll(window.scrollY);
      const onResize = () => valley.resize();
      const onMove = e => {
        if (e.pointerType !== 'mouse') return;
        valley.setPointer((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      };
      const onLeave = () => valley.clearPointer();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);
      document.addEventListener('visibilitychange', sync);
      if (!lite) {
        window.addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('pointerleave', onLeave);
      }
      const unsubscribeTheme = subscribeTheme((theme, options) => valley.setTheme(theme, options));
      onScroll();
      cleanups.push(() => {
        unsubscribeTheme();
        io.disconnect();
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', sync);
        window.removeEventListener('pointermove', onMove);
        document.documentElement.removeEventListener('pointerleave', onLeave);
        valley.dispose();
      });
    };

    // Wait for an idle moment so the valley never competes with first paint.
    const idle = window.requestIdleCallback || (cb => setTimeout(cb, 200));
    const handle = idle(() => boot().catch(() => {}), { timeout: 1500 });
    return () => {
      disposed = true;
      (window.cancelIdleCallback || clearTimeout)(handle);
      cleanups.forEach(fn => fn());
      valleyRef.current = null;
    };
  }, []);

  const controls = useRef({ setOrder: on => valleyRef.current?.setOrder(on) }).current;

  return (
    <ValleyContext.Provider value={controls}>
      <div className={`lp-valley${ready ? ' is-ready' : ''}`} aria-hidden="true">
        <canvas ref={canvasRef} className="lp-valley-canvas" />
      </div>
      {children}
    </ValleyContext.Provider>
  );
}
