import { useSyncExternalStore } from 'react';

const MOBILE_BREAKPOINT = 768;

const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);

const subscribe = (onChange: () => void) => {
  mql.addEventListener('change', onChange);

  return () => mql.removeEventListener('change', onChange);
};

const getSnapshot = () => mql.matches;

export const useIsMobile = () => useSyncExternalStore(subscribe, getSnapshot);
