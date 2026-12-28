import { useEffect } from 'react';

/**
 * Locks page scrolling while `locked` is true and restores the previous value afterwards.
 * Used by the mobile menu, dialogs and the gallery lightbox.
 */
export default function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}
