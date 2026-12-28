import { useState } from 'react';
import { ArrowLeft, Compass, Info } from 'lucide-react';
import { admissions } from '../data/content';
import { scrollToHash, toPersianDigits } from '../lib/utils';
import Reveal from './ui/Reveal';
import Modal from './ui/Modal';

export default function Admissions() {
  const [guideOpen, setGuideOpen] = useState(false);

  const goTo = (href) => (event) => {
    event.preventDefault();
    setGuideOpen(false);
    window.setTimeout(() => scrollToHash(href), 90);
  };

  return (
    <section
      id="admissions"
      aria-labelledby="admissions-title"
      className="relative bg-white pt-20 sm:pt-24 lg:pt-28"
    >
      <div className="shell">
        <Reveal className="relative isolate overflow-hidden rounded-[2.5rem] bg-linear-to-br from-navy-950 via-navy-800 to-brand-800 p-7 text-white shadow-panel sm:p-10 lg:p-14">
          {/* Decoration */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="bg-blueprint absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_80%_80%_at_30%_40%,black,transparent)]" />
            <div className="pattern-girih absolute inset-0 opacity-[0.06]" />
            <div className="animate-glow absolute -top-24 -end-16 h-96 w-96 rounded-full bg-aqua-400/25 blur-[120px]" />
            <div className="absolute -bottom-28 -start-16 h-80 w-80 rounded-full bg-brand-500/35 blur-[110px]" />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow-pill-light">
                <Compass size={14} aria-hidden="true" className="text-aqua-300" />
                {admissions.eyebrow}
              </p>

              <h2
                id="admissions-title"
                className="mt-4 text-[1.7rem] leading-[1.55] font-black sm:text-[2.15rem] lg:text-[2.5rem] lg:leading-[1.5]"
              >
                {admissions.title}
              </h2>

              <p className="mt-4 max-w-xl text-[14.5px] leading-[2.15] text-mist-200/85 sm:text-[15px]">
                {admissions.description}
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => setGuideOpen(true)}
                  aria-haspopup="dialog"
                  className="btn btn-white btn-lg group"
                >
                  {admissions.primaryCta}
                  <ArrowLeft
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-x-1"
                  />
                </button>
                <a href="#contact" className="btn btn-glass btn-lg">
                  {admissions.secondaryCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="mb-4 text-[12.5px] leading-6 font-bold text-mist-200/75">
                {admissions.stepsTitle}
              </p>
              <ol className="space-y-3.5">
                {admissions.points.map((point, index) => (
                  <li
                    key={point.title}
                    className="flex gap-4 rounded-2xl border border-white/12 bg-white/[0.07] p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.11]"
                  >
                    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                      <point.icon size={21} aria-hidden="true" />
                      <span className="absolute -top-1.5 -end-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-navy-900 bg-aqua-400 text-[10px] leading-none font-black text-navy-950">
                        {toPersianDigits(index + 1)}
                      </span>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[14px] leading-7 font-extrabold text-white">
                        {point.title}
                      </span>
                      <span className="mt-0.5 block text-[12px] leading-[1.95] text-mist-200/80">
                        {point.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <p className="mt-8 flex max-w-2xl items-start gap-2.5 border-t border-white/10 pt-5 text-[12px] leading-[2] text-mist-200/75">
            <Info size={15} aria-hidden="true" className="mt-1.5 shrink-0 text-aqua-300" />
            <span>{admissions.note}</span>
          </p>
        </Reveal>
      </div>

      {/* Registration guide modal */}
      <Modal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        eyebrow={admissions.guide.eyebrow}
        title={admissions.guide.title}
      >
        <p className="text-[14px] leading-[2.1] text-ink-700">{admissions.guide.intro}</p>

        <ol className="mt-6 space-y-3.5">
          {admissions.guide.steps.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-2xl border border-line bg-mist-50/70 p-4"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-[14px] font-black text-white shadow-glow">
                {toPersianDigits(index + 1)}
              </span>
              <span className="min-w-0">
                <span className="block text-[14.5px] leading-7 font-extrabold text-ink-900">
                  {step.title}
                </span>
                <span className="mt-1 block text-[13px] leading-[2] text-copy">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>

        <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-brand-200/70 bg-brand-50/70 p-4 text-[12.5px] leading-[2] text-ink-700">
          <Info size={16} aria-hidden="true" className="mt-1 shrink-0 text-brand-600" />
          <span>{admissions.guide.note}</span>
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href="#majors" onClick={goTo('#majors')} className="btn btn-primary flex-1">
            {admissions.guide.majorsCta}
          </a>
          <a href="#contact" onClick={goTo('#contact')} className="btn btn-outline flex-1">
            {admissions.guide.contactCta}
          </a>
        </div>
      </Modal>
    </section>
  );
}
