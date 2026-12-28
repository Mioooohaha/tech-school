import { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Navigation, Phone, TriangleAlert } from 'lucide-react';
import { contact, school } from '../data/content';
import { copyText, getPhoneHref } from '../lib/utils';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function Contact() {
  const [copyState, setCopyState] = useState('idle');
  const timerRef = useRef(null);
  const phoneHref = getPhoneHref(school.phone);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleCopy = async () => {
    const ok = await copyText(school.address);
    setCopyState(ok ? 'copied' : 'error');
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyState('idle'), 2600);
  };

  const copyLabel =
    copyState === 'copied'
      ? contact.copiedLabel
      : copyState === 'error'
        ? contact.copyErrorLabel
        : contact.copyLabel;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-white pt-20 pb-20 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-dots absolute -end-8 top-24 h-72 w-72 opacity-50 [mask-image:radial-gradient(circle,black,transparent_72%)]" />
        <div className="absolute -start-24 bottom-10 h-80 w-80 rounded-full bg-brand-100/50 blur-[120px]" />
      </div>

      <div className="shell relative">
        <SectionHeading
          eyebrow={contact.eyebrow}
          title={contact.title}
          description={contact.description}
          titleId="contact-title"
          className="max-w-2xl"
        />

        <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* Info cards */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Reveal className="rounded-[1.9rem] border border-line bg-white p-6 shadow-soft transition-shadow duration-500 hover:shadow-card sm:p-7">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <MapPin size={22} aria-hidden="true" />
                </span>
                <span>
                  <h3 className="block text-[15.5px] leading-7 font-extrabold text-ink-900">
                    {contact.addressTitle}
                  </h3>
                  <span className="block text-[12px] leading-6 text-copy">{school.district}</span>
                </span>
              </div>

              <address className="mt-5 text-[15px] leading-[2.2] font-semibold text-ink-700 not-italic">
                {school.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn btn-sm border border-line bg-mist-50 text-ink-900 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  {copyState === 'copied' ? (
                    <Check size={16} aria-hidden="true" className="text-emerald-600" />
                  ) : copyState === 'error' ? (
                    <TriangleAlert size={16} aria-hidden="true" className="text-rose-600" />
                  ) : (
                    <Copy size={15} aria-hidden="true" />
                  )}
                  {copyState === 'idle' ? contact.copyLabel : copyLabel}
                </button>

                <a
                  href={school.map.osmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <Navigation size={15} aria-hidden="true" />
                  {contact.routeLabel}
                </a>
              </div>

              <p aria-live="polite" role="status" className="sr-only">
                {copyState === 'copied'
                  ? contact.copiedLabel
                  : copyState === 'error'
                    ? contact.copyErrorLabel
                    : ''}
              </p>
              {copyState === 'error' && (
                <p className="mt-3 text-[12px] leading-6 font-semibold text-rose-600">
                  {contact.copyErrorLabel}
                </p>
              )}
            </Reveal>

            {phoneHref ? (
              <Reveal
                delay={100}
                as="a"
                href={phoneHref}
                className="group flex items-center justify-between gap-4 rounded-[1.9rem] border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card sm:p-7"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                    <Phone size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[12px] leading-6 font-semibold text-copy">
                      {contact.phoneTitle}
                    </span>
                    <span
                      dir="ltr"
                      className="mt-0.5 block text-start text-[19px] leading-8 font-black text-ink-900 transition-colors duration-300 group-hover:text-brand-700 sm:text-[21px]"
                    >
                      {school.phone}
                    </span>
                  </span>
                </span>
                <span className="shrink-0 text-[12px] leading-6 font-bold text-brand-700">
                  {contact.callLabel}
                </span>
              </Reveal>
            ) : (
              <Reveal
                delay={100}
                className="rounded-[1.9rem] border border-dashed border-brand-300/80 bg-linear-to-bl from-brand-50/80 via-white to-white p-6 sm:p-7"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-white text-brand-600 shadow-sm">
                    <Phone size={20} aria-hidden="true" />
                  </span>
                  <h3 className="text-[15.5px] leading-7 font-extrabold text-ink-900">
                    {contact.phoneTitle}
                  </h3>
                </div>
                <p className="mt-4 text-[13.5px] leading-[2.1] font-semibold text-ink-700">
                  {contact.phonePending}
                </p>
                <p className="mt-1.5 text-[12px] leading-[2] text-copy">{contact.phonePendingHint}</p>
              </Reveal>
            )}
          </div>

          {/* Map */}
          <Reveal delay={140} className="relative lg:col-span-7">
            <div className="relative h-full min-h-[420px] overflow-hidden rounded-[2rem] border border-line bg-mist-100 shadow-card sm:min-h-[460px]">
              <div
                aria-hidden="true"
                className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-copy"
              >
                <MapPin size={28} className="text-brand-600" />
                <span className="text-[12.5px] font-semibold">{contact.mapTitle}</span>
              </div>
              <iframe
                title={contact.mapIframeTitle}
                src={school.map.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />

              <div className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-auto sm:start-6 sm:bottom-6 sm:max-w-[300px]">
                <div className="pointer-events-auto rounded-2xl border border-line/80 bg-white/95 p-4 shadow-card backdrop-blur-md sm:p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <MapPin size={19} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[13.5px] leading-7 font-extrabold text-ink-900">
                        {contact.mapCardTitle}
                      </span>
                      <span className="mt-0.5 block text-[12px] leading-[1.95] text-copy">
                        {contact.mapCardText}
                      </span>
                    </span>
                  </div>
                  <a
                    href={school.map.osmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[12px] leading-6 font-bold text-brand-700 transition-colors hover:text-brand-800"
                  >
                    {contact.mapLinkLabel}
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
