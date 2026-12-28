import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpLeft, MapPin, Phone, X, Menu } from 'lucide-react';
import { navLinks, school } from '../data/content';
import useScrollLock from '../hooks/useScrollLock';
import { getPhoneHref, scrollToHash, toPersianDigits } from '../lib/utils';
import Logo from './ui/Logo';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Navbar({ activeId }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const headerRef = useRef(null);

  const menuRef = useRef(null);
  useScrollLock(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== 'Tab') return;

      /* Keep keyboard focus within the header (logo + toggle) and the menu panel. */
      const groups = [headerRef.current, menuRef.current];
      const focusable = groups
        .flatMap((group) => (group ? Array.from(group.querySelectorAll(FOCUSABLE)) : []))
        .filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !focusable.includes(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !focusable.includes(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, closeMenu]);

  /* Restore focus to the hamburger button after the menu closes (keyboard users). */
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) {
      menuButtonRef.current?.focus({ preventScroll: true });
    }
    wasOpen.current = open;
  }, [open]);

  const solid = scrolled && !open; // white glass bar after scrolling (dark glass over the open mobile menu)

  const handleMobileLink = (event, href) => {
    event.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToHash(href), 90);
  };

  const phoneHref = getPhoneHref(school.phone);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
          solid
            ? 'border-b border-line/80 bg-white/85 shadow-[0_12px_40px_-26px_rgba(8,22,46,0.45)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="shell flex h-[76px] items-center justify-between gap-3">
          <Logo light={!solid} onClick={(event) => open && handleMobileLink(event, '#home')} />

          {/* Desktop navigation */}
          <nav aria-label="ناوبری اصلی" className="hidden items-center xl:flex">
            {navLinks.map((link) => {
              const active = activeId === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'location' : undefined}
                  className={`relative rounded-full px-2.5 py-2 text-[13px] leading-6 font-bold whitespace-nowrap transition-colors duration-300 ${
                    solid
                      ? active
                        ? 'text-brand-700'
                        : 'text-ink-700 hover:bg-brand-50 hover:text-brand-700'
                      : active
                        ? 'text-white'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full transition-all duration-300 ${
                      active
                        ? solid
                          ? 'scale-x-100 bg-brand-600 opacity-100'
                          : 'scale-x-100 bg-aqua-400 opacity-100'
                        : 'scale-x-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#admissions"
              className="btn btn-primary btn-sm hidden min-[1360px]:inline-flex"
            >
              مشاوره و ثبت‌نام
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'بستن منوی ناوبری' : 'باز کردن منوی ناوبری'}
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 xl:hidden ${
                solid
                  ? 'border-line bg-mist-50 text-ink-900 hover:border-brand-600 hover:bg-brand-600 hover:text-white'
                  : 'border-white/15 bg-white/[0.07] text-white backdrop-blur-md hover:border-white/35 hover:bg-white/15'
              }`}
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet full-screen menu */}
      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="منوی ناوبری"
        hidden={!open}
        className={`fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-navy-950 xl:hidden ${
          open ? 'animate-fade-in' : ''
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="bg-blueprint mask-fade-grid absolute inset-0 opacity-50" />
          <div className="absolute -start-24 top-1/4 h-80 w-80 rounded-full bg-brand-600/25 blur-[110px]" />
          <div className="absolute -end-20 bottom-0 h-72 w-72 rounded-full bg-aqua-500/15 blur-[110px]" />
        </div>

        <div className="shell relative flex min-h-full flex-col pt-[96px] pb-10">
          <nav aria-label="ناوبری موبایل" className="flex flex-col">
            {navLinks.map((link, index) => {
              const active = activeId === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleMobileLink(event, link.href)}
                  aria-current={active ? 'location' : undefined}
                  className="group flex items-center justify-between border-b border-white/[0.07] py-3.5 transition-colors duration-200"
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`text-[12px] font-bold tabular-nums ${
                        active ? 'text-aqua-300' : 'text-fog/60'
                      }`}
                    >
                      {toPersianDigits(String(index + 1).padStart(2, '0'))}
                    </span>
                    <span
                      className={`text-[19px] leading-8 font-extrabold transition-colors duration-200 sm:text-[21px] ${
                        active ? 'text-white' : 'text-mist-200/80 group-hover:text-white'
                      }`}
                    >
                      {link.label}
                    </span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 rounded-full bg-aqua-400"
                      />
                    )}
                  </span>
                  <ArrowUpLeft
                    size={20}
                    aria-hidden="true"
                    className="text-fog/50 transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-0.5 group-hover:text-aqua-300"
                  />
                </a>
              );
            })}
          </nav>

          <div className="mt-auto space-y-4 pt-8">
            <button
              type="button"
              onClick={(event) => handleMobileLink(event, '#admissions')}
              className="btn btn-primary btn-lg w-full"
            >
              مشاوره و ثبت‌نام
            </button>

            <div className="flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-[13px] leading-7 text-mist-200">
              <p className="flex items-start gap-2.5">
                <MapPin size={17} aria-hidden="true" className="mt-1 shrink-0 text-aqua-300" />
                <span>{school.address}</span>
              </p>
              {phoneHref && (
                <a
                  href={phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone size={17} aria-hidden="true" className="shrink-0 text-aqua-300" />
                  <span dir="ltr">{school.phone}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
