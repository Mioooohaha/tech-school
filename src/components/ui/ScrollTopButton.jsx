import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { scrollToHash } from '../../lib/utils';

/**
 * Floating "back to top" control that appears after the visitor scrolls past the
 * hero and hides again while the footer (which has its own back-to-top link) is
 * on screen, so the two controls never stack on top of each other.
 */
export default function ScrollTopButton() {
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 720);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), {
      rootMargin: '0px 0px -48px 0px',
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const visible = pastHero && !footerVisible;

  return (
    <button
      type="button"
      onClick={() => scrollToHash('#home')}
      aria-label="بازگشت به بالای صفحه"
      title="بازگشت به بالای صفحه"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed end-5 bottom-5 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-line bg-white/95 text-brand-700 shadow-card backdrop-blur-md transition-all duration-500 ease-smooth hover:-translate-y-1 hover:border-brand-600 hover:bg-brand-600 hover:text-white sm:end-7 sm:bottom-7 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp size={19} aria-hidden="true" />
    </button>
  );
}
