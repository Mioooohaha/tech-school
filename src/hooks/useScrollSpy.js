import { useEffect, useRef, useState } from 'react';

/**
 * Tracks which section is currently crossing the middle band of the viewport.
 * Keeps the previous active id while scrolling through sections that are not
 * part of the navigation (e.g. the admissions banner) so the indicator never flickers.
 * @param {string[]} ids - Section ids in document order (must be referentially stable).
 */
export default function useScrollSpy(ids) {
  const [activeId, setActiveId] = useState('');
  const visibilityRef = useRef(new Map());

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const visibility = visibilityRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visibility.set(entry.target.id, entry.isIntersecting));
        const current = ids.find((id) => visibility.get(id));
        if (current) {
          setActiveId((previous) => (previous === current ? previous : current));
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
