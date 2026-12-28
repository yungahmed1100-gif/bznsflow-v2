import { useSyncExternalStore } from 'react';

/** Whether a media query matches now. False while prerendering. */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    notify => {
      const media = window.matchMedia(query);
      media.addEventListener('change', notify);
      return () => media.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
