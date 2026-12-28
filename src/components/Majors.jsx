import { useState } from 'react';
import { ArrowLeft, Check, Info, Sparkles } from 'lucide-react';
import { majors, majorsSection } from '../data/content';
import { scrollToHash } from '../lib/utils';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import Modal from './ui/Modal';

export default function Majors() {
  const [activeMajor, setActiveMajor] = useState(null);

  const goToContact = (event) => {
    event.preventDefault();
    setActiveMajor(null);
    window.setTimeout(() => scrollToHash('#contact'), 90);
  };

  return (
    <section
      id="majors"
      aria-labelledby="majors-title"
      className="relative overflow-hidden bg-mist-50 py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-dots absolute end-0 top-16 h-72 w-72 opacity-60 [mask-image:radial-gradient(circle,black,transparent_72%)]" />
        <div className="absolute -start-28 bottom-10 h-96 w-96 rounded-full bg-brand-100/60 blur-[120px]" />
      </div>

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={majorsSection.eyebrow}
            title={majorsSection.title}
            description={majorsSection.description}
            titleId="majors-title"
            className="max-w-2xl"
          />

          <Reveal
            delay={220}
            className="hidden shrink-0 items-center gap-4 self-start rounded-3xl border border-line bg-white p-5 pe-7 shadow-soft lg:flex"
          >
            <span className="text-gradient-deep text-[3.6rem] leading-none font-black">
              {majorsSection.countValue}
            </span>
            <span>
              <span className="block text-[14.5px] leading-7 font-extrabold text-ink-900">
                {majorsSection.countLabel}
              </span>
              <span className="block text-[12px] leading-6 text-copy">
                {majorsSection.countHint}
              </span>
            </span>
          </Reveal>
        </div>

        {/* Six majors */}
        <ul className="mt-12 grid list-none gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {majors.map((major, index) => (
            <Reveal
              as="li"
              key={major.id}
              delay={(index % 3) * 90}
              className="group relative flex flex-col overflow-hidden rounded-[1.9rem] border border-line/80 bg-white shadow-soft transition-all duration-500 ease-smooth hover:-translate-y-2 hover:border-brand-200 hover:shadow-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                <img
                  src={major.image}
                  alt={major.imageAlt}
                  width="880"
                  height="550"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-smooth group-hover:scale-[1.07]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-navy-950/70 via-navy-950/5 to-navy-950/15"
                />
                <span className="absolute top-4 start-4 rounded-full border border-white/15 bg-navy-950/55 px-3 py-1 text-[11.5px] leading-5 font-bold text-white backdrop-blur-md">
                  {major.number}
                </span>
                <span className="absolute top-4 end-4 rounded-full bg-white/85 px-2.5 py-1 text-[10.5px] leading-5 font-semibold text-ink-700 backdrop-blur-md">
                  {majorsSection.imageNote}
                </span>

                <span className="absolute bottom-0 start-6 flex h-14 w-14 translate-y-1/2 items-center justify-center rounded-2xl border-4 border-white bg-linear-to-br from-brand-500 to-brand-700 text-white shadow-glow transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-105">
                  <major.icon size={24} aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col px-6 pt-10 pb-6 sm:px-7 sm:pb-7">
                <h3 className="min-h-[2.75rem] text-[19px] leading-[1.65] font-black text-ink-900">
                  {major.name}
                </h3>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-[2.05] text-copy">
                  {major.description}
                </p>

                <ul className="mt-4 flex list-none flex-wrap gap-2">
                  {major.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-mist-100 px-3 py-1 text-[11.5px] leading-6 font-semibold text-ink-700 transition-colors duration-300 group-hover:bg-brand-50 group-hover:text-brand-800"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center justify-between border-t border-line/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveMajor(major)}
                    aria-haspopup="dialog"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full text-[13px] leading-7 font-extrabold text-brand-700 transition-colors duration-200 hover:text-brand-800"
                  >
                    {majorsSection.detailCta}
                    <ArrowLeft
                      size={17}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-x-1"
                    />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Guidance strip */}
        <Reveal className="mt-12 flex flex-col items-center justify-between gap-5 rounded-[1.75rem] border border-brand-200/70 bg-linear-to-l from-brand-50 to-white p-6 text-center shadow-soft sm:flex-row sm:p-7 sm:text-start">
          <p className="flex items-center gap-3.5 text-[14px] leading-[2] font-semibold text-ink-700">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-sm">
              <Sparkles size={20} aria-hidden="true" />
            </span>
            {majorsSection.helpText}
          </p>
          <a href={majorsSection.helpCta.href} className="btn btn-primary btn-sm shrink-0">
            {majorsSection.helpCta.label}
          </a>
        </Reveal>
      </div>

      {/* Major details modal */}
      <Modal
        open={Boolean(activeMajor)}
        onClose={() => setActiveMajor(null)}
        eyebrow={majorsSection.detailModalEyebrow}
        title={activeMajor?.name ?? ''}
      >
        {activeMajor && (
          <div>
            <div className="relative aspect-[16/8] overflow-hidden rounded-2xl bg-mist-100">
              <img
                src={activeMajor.image}
                alt={activeMajor.imageAlt}
                width="1320"
                height="660"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 start-3 rounded-full bg-navy-950/60 px-3 py-1 text-[10.5px] leading-5 font-semibold text-white backdrop-blur-md">
                {majorsSection.imageNote}
              </span>
            </div>

            <p className="mt-5 text-[14.5px] leading-[2.1] text-ink-700">{activeMajor.details.intro}</p>

            <h3 className="mt-6 text-[15.5px] font-extrabold text-ink-900">
              {majorsSection.detailLearnTitle}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {activeMajor.details.learn.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[13.5px] leading-[2] text-copy">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 text-[15.5px] font-extrabold text-ink-900">
              {majorsSection.detailSkillsTitle}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {activeMajor.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full bg-mist-100 px-3.5 py-1 text-[12px] leading-6 font-semibold text-ink-700"
                >
                  {skill}
                </li>
              ))}
            </ul>

            <p className="mt-6 flex items-start gap-2.5 rounded-2xl border border-line bg-mist-50 p-4 text-[12.5px] leading-[2] text-copy">
              <Info size={16} aria-hidden="true" className="mt-1 shrink-0 text-brand-600" />
              <span>{majorsSection.detailNote}</span>
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" onClick={goToContact} className="btn btn-primary flex-1">
                {majorsSection.helpCta.label}
              </a>
              <button
                type="button"
                onClick={() => setActiveMajor(null)}
                className="btn btn-outline"
              >
                بستن
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
