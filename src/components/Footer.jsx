import { useState } from 'react';
import { ArrowUp, ExternalLink, Info, MapPin, Phone } from 'lucide-react';
import { footer, imageCredits, majors, navLinks, school } from '../data/content';
import { getPersianYear, getPhoneHref, scrollToHash } from '../lib/utils';
import Logo from './ui/Logo';
import Modal from './ui/Modal';

export default function Footer() {
  const [creditsOpen, setCreditsOpen] = useState(false);
  const year = getPersianYear();
  const phoneHref = getPhoneHref(school.phone);

  const backToTop = (event) => {
    event.preventDefault();
    scrollToHash('#home');
  };

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-mist-200">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-l from-transparent via-brand-500/80 to-transparent"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="pattern-girih absolute inset-0 opacity-[0.035]" />
        <div className="absolute -top-32 start-1/3 h-80 w-80 rounded-full bg-brand-600/20 blur-[120px]" />
        <div className="absolute -bottom-24 -end-16 h-72 w-72 rounded-full bg-aqua-500/10 blur-[110px]" />
      </div>

      <div className="shell relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-[13px] leading-[2.1] text-fog">{footer.about}</p>
            <p className="mt-6 flex max-w-sm items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-[11.5px] leading-[2] text-fog">
              <Info size={15} aria-hidden="true" className="mt-1 shrink-0 text-aqua-300" />
              <span>{footer.sampleNote}</span>
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="دسترسی سریع" className="lg:col-span-2">
            <h2 className="footer-title">{footer.quickTitle}</h2>
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer-link group">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-brand-400 transition-transform duration-300 group-hover:scale-150"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Majors */}
          <nav aria-label="رشته‌های تحصیلی" className="lg:col-span-3">
            <h2 className="footer-title">{footer.majorsTitle}</h2>
            <ul className="space-y-1">
              {majors.map((major) => (
                <li key={major.id}>
                  <a href="#majors" className="footer-link">
                    <major.icon size={15} aria-hidden="true" className="shrink-0 text-brand-400" />
                    {major.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="footer-title">{footer.contactTitle}</h2>
            <ul className="space-y-3.5 text-[13px] leading-[2.05] text-fog">
              <li className="flex items-start gap-3">
                <MapPin size={17} aria-hidden="true" className="mt-1.5 shrink-0 text-brand-400" />
                <span>{school.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={17} aria-hidden="true" className="mt-1.5 shrink-0 text-brand-400" />
                {phoneHref ? (
                  <a
                    href={phoneHref}
                    dir="ltr"
                    className="font-bold text-white transition-colors hover:text-aqua-300"
                  >
                    {school.phone}
                  </a>
                ) : (
                  <span>{footer.phonePending}</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-6 text-[12px] leading-[2] text-fog sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} — {footer.copyrightPrefix}
          </p>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <button
              type="button"
              onClick={() => setCreditsOpen(true)}
              aria-haspopup="dialog"
              className="cursor-pointer rounded-full px-3 py-1.5 font-bold text-mist-200 underline decoration-brand-400/60 decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-white"
            >
              {footer.creditsLabel}
            </button>
            <a
              href="#home"
              onClick={backToTop}
              aria-label={footer.backToTop}
              title={footer.backToTop}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-500 hover:bg-brand-600"
            >
              <ArrowUp size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Image credits modal */}
      <Modal
        open={creditsOpen}
        onClose={() => setCreditsOpen(false)}
        eyebrow={imageCredits.eyebrow}
        title={imageCredits.title}
      >
        <p className="text-[13.5px] leading-[2.1] text-ink-700">{imageCredits.intro}</p>
        <ul className="mt-5 space-y-3">
          {imageCredits.items.map((item) => (
            <li
              key={`${item.title}-${item.sourceUrl}`}
              className="flex flex-col gap-2.5 rounded-2xl border border-line bg-mist-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="text-[13.5px] leading-7 font-extrabold text-ink-900">{item.title}</p>
                <p className="text-[12px] leading-6 text-copy">اثر {item.author}</p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {item.licenseUrl ? (
                  <a
                    href={item.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-brand-50 px-3 py-1 text-[11px] leading-6 font-bold text-brand-700 transition-colors hover:bg-brand-100"
                  >
                    {item.license}
                  </a>
                ) : (
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] leading-6 font-bold text-brand-700">
                    {item.license}
                  </span>
                )}
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[11px] leading-6 font-bold text-ink-700 transition-colors hover:border-brand-300 hover:text-brand-700"
                >
                  منبع
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <button type="button" onClick={() => setCreditsOpen(false)} className="btn btn-outline w-full sm:w-auto">
            بستن
          </button>
        </div>
      </Modal>
    </footer>
  );
}
