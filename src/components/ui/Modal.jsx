import { useCallback, useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import useScrollLock from '../../hooks/useScrollLock';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const WIDTHS = {
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-2xl',
  xl: 'sm:max-w-3xl',
};

/**
 * Accessible dialog used for the registration guide, major details, news articles
 * and image credits. Locks page scroll, closes on Escape / backdrop click, traps
 * focus inside the panel and restores focus to the trigger on close.
 */
export default function Modal({ open, onClose, title, eyebrow, size = 'lg', children }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const titleId = useId();
  useScrollLock(open);

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null,
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (!open) return undefined;

    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [open, handleKeyDown]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="بستن پنجره"
        tabIndex={-1}
        onClick={onClose}
        className="animate-fade-in absolute inset-0 cursor-default bg-navy-950/80 backdrop-blur-sm"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`animate-sheet-in sm:animate-modal-in relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[1.9rem] bg-white text-ink-900 shadow-panel outline-none sm:max-h-[88vh] sm:rounded-[1.9rem] ${
          WIDTHS[size] ?? WIDTHS.lg
        }`}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-[3px] bg-linear-to-l from-brand-600 via-brand-400 to-aqua-400"
        />

        <div className="flex items-start justify-between gap-5 border-b border-line px-6 py-5 sm:px-8 sm:py-6">
          <div className="min-w-0">
            {eyebrow && (
              <p className="text-[12.5px] leading-6 font-bold text-brand-700">{eyebrow}</p>
            )}
            <h2
              id={titleId}
              className="mt-1 text-[1.45rem] leading-[1.6] font-black text-ink-900 sm:text-[1.75rem]"
            >
              {title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="mt-1 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-mist-50 text-ink-900 transition-all duration-200 hover:border-brand-600 hover:bg-brand-600 hover:text-white"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain px-6 py-6 sm:px-8 sm:py-7">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
