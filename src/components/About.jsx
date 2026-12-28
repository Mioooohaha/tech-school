import { ArrowLeft, Quote } from 'lucide-react';
import { about } from '../data/content';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-white pt-[8.5rem] pb-20 sm:pt-36 lg:pt-48 lg:pb-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-dots absolute -start-10 top-24 h-64 w-64 opacity-60 [mask-image:radial-gradient(circle,black,transparent_72%)]" />
        <div className="absolute -end-24 top-1/3 h-96 w-96 rounded-full bg-brand-100/50 blur-[110px]" />
      </div>

      <div className="shell relative grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Image collage */}
        <div className="relative lg:col-span-5">
          <Reveal className="relative mx-auto max-w-[460px] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -top-5 -start-5 hidden h-28 w-28 rounded-3xl border-2 border-brand-200/70 sm:block"
            />

            <figure className="relative me-8 aspect-[4/4.75] overflow-hidden rounded-[2.25rem] bg-mist-100 shadow-card sm:me-14">
              <img
                src={about.images.main.src}
                alt={about.images.main.alt}
                width="1000"
                height="1188"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-navy-950/35 via-transparent to-transparent"
              />
              <span className="absolute top-4 start-4 rounded-full border border-white/25 bg-navy-950/55 px-3 py-1 text-[11px] leading-5 font-semibold text-white backdrop-blur-md">
                {about.imageNote}
              </span>
            </figure>

            <figure className="absolute end-0 bottom-10 w-[46%] max-w-[236px] -rotate-2 overflow-hidden rounded-[1.75rem] border-[5px] border-white bg-mist-100 shadow-card transition-transform duration-500 ease-smooth hover:rotate-0">
              <div className="relative aspect-[4/4.6]">
                <img
                  src={about.images.detail.src}
                  alt={about.images.detail.alt}
                  width="560"
                  height="644"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-2.5 start-2.5 rounded-full bg-navy-950/60 px-2.5 py-0.5 text-[10px] leading-5 font-semibold text-white backdrop-blur-md">
                  {about.imageNote}
                </span>
              </div>
            </figure>
          </Reveal>

          <Reveal delay={140} className="relative mt-8 ms-0 max-w-[440px] sm:ms-8 lg:ms-2">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-navy-950 p-6 pe-16 text-white shadow-card sm:p-7 sm:pe-20">
              <div aria-hidden="true" className="pattern-girih absolute inset-0 opacity-[0.07]" />
              <Quote
                size={74}
                aria-hidden="true"
                className="absolute -bottom-3 end-4 text-brand-500/25"
              />
              <p className="relative text-[14.5px] leading-[2.05] font-bold text-mist-100">
                «{about.quote}»
              </p>
            </div>
          </Reveal>
        </div>

        {/* Copy */}
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow={about.eyebrow}
            title={about.title}
            titleId="about-title"
            className="max-w-none"
          />

          <Reveal as="p" delay={120} className="mt-6 text-[15.5px] leading-[2.15] font-semibold text-ink-700 sm:text-base">
            {about.lead}
          </Reveal>

          <div className="mt-4 space-y-3">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal
                as="p"
                key={paragraph.slice(0, 24)}
                delay={180 + index * 70}
                className="text-[14.5px] leading-[2.15] text-copy"
              >
                {paragraph}
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {about.pillars.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delay={120 + index * 80}
                y={20}
                className="group flex gap-4 rounded-2xl border border-line/80 bg-mist-50/70 p-4.5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-soft sm:p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-brand-600 shadow-sm transition-all duration-300 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white">
                  <pillar.icon size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[14.5px] leading-7 font-extrabold text-ink-900">
                    {pillar.title}
                  </span>
                  <span className="mt-1 block text-[12.5px] leading-[1.95] text-copy">
                    {pillar.text}
                  </span>
                </span>
              </Reveal>
            ))}
          </div>

          <Reveal delay={160} className="mt-9">
            <a
              href={about.cta.href}
              className="group inline-flex items-center gap-2 text-[14px] leading-7 font-extrabold text-brand-700 transition-colors duration-200 hover:text-brand-800"
            >
              {about.cta.label}
              <ArrowLeft
                size={18}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
