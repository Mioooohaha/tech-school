import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import useScrollLock from '../../hooks/useScrollLock';
import { toPersianDigits } from '../../lib/utils';

/**
 * Accessible full-screen image viewer.
 * Keyboard: Esc closes, ArrowLeft = next image, ArrowRight = previous image (RTL),
 * Tab cycles between the controls. Focus is restored to the trigger on close.
 */
export default function Lightbox({ items, index, onClose, onPrev, onNext, onSelect }) {
  const rootRef = useRef(null);
  const closeRef = useRef(null);
  const open = items.length > 0 && index !== null && index >= 0 && index < items.length;
  useScrollLock(open);

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNext();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onPrev();
        return;
      }
      if (event.key !== 'Tab') return;

      const root = rootRef.current;
      if (!root) return;
      const focusable = Array.from(root.querySelectorAll('button:not([disabled])')).filter(
        (element) => element.offsetParent !== null,
      );
      if (focusable.length === 0) return;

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
    [onClose, onNext, onPrev],
  );

  useEffect(() => {
    if (!open) return undefined;

    const previousFocus = document.activeElement;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [open, handleKeyDown]);

  if (!open) return null;

  const current = items[index];
  const multiple = items.length > 1;

  return createPortal(
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`نمایش تصویر: ${current.title}`}
      className="animate-fade-in fixed inset-0 z-[110] flex flex-col bg-navy-950/95 text-white backdrop-blur-xl"
    >
      {/* Top bar */}
      <div className="shell flex shrink-0 items-center justify-between gap-4 py-4 sm:py-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[12px] leading-6 font-bold text-white backdrop-blur-md">
            {toPersianDigits(index + 1)} از {toPersianDigits(items.length)}
          </span>
          <p className="hidden truncate text-[13px] leading-7 font-semibold text-mist-200/80 sm:block">
            {current.categoryLabel}
          </p>
        </div>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="بستن نمایش تصویر"
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white hover:text-navy-900"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      {/* Stage */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-3 sm:px-24">
        {multiple && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="تصویر قبلی"
            className="absolute start-2 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-navy-900/70 text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white hover:text-navy-900 sm:start-6 sm:h-13 sm:w-13"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        )}

        <figure className="flex max-h-full min-w-0 flex-col items-center gap-4">
          <div
            key={current.id}
            className="animate-zoom-in relative overflow-hidden rounded-2xl border border-white/10 bg-navy-900 shadow-panel"
          >
            <img
              src={current.image}
              alt={current.alt}
              className="max-h-[62dvh] w-auto max-w-full object-contain sm:max-h-[68dvh]"
            />
            <span className="absolute top-3 start-3 rounded-full border border-white/15 bg-navy-950/60 px-3 py-1 text-[10.5px] leading-5 font-semibold text-white/90 backdrop-blur-md">
              تصویر نمونه
            </span>
          </div>
          <figcaption className="max-w-2xl text-center">
            <p className="text-[12px] leading-6 font-bold text-aqua-300">{current.categoryLabel}</p>
            <p className="mt-0.5 text-[15px] leading-8 font-extrabold text-white sm:text-base">
              {current.title}
            </p>
          </figcaption>
        </figure>

        {multiple && (
          <button
            type="button"
            onClick={onNext}
            aria-label="تصویر بعدی"
            className="absolute end-2 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-navy-900/70 text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white hover:text-navy-900 sm:end-6 sm:h-13 sm:w-13"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Thumbnail strip */}
      {multiple && (
        <div className="shrink-0 px-4 pb-4 sm:pb-5">
          <div className="no-scrollbar mx-auto flex max-w-3xl items-center justify-start gap-2 overflow-x-auto sm:justify-center">
            {items.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(itemIndex)}
                aria-label={`نمایش تصویر ${toPersianDigits(itemIndex + 1)}: ${item.title}`}
                aria-current={itemIndex === index ? 'true' : undefined}
                className={`relative h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all duration-300 sm:h-14 sm:w-20 ${
                  itemIndex === index
                    ? 'scale-105 border-aqua-400 opacity-100 shadow-glow'
                    : 'border-transparent opacity-45 hover:opacity-90'
                }`}
              >
                <img src={item.image} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>,
    document.body,
  );
}
