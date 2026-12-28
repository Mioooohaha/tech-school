import { ArrowLeft, GraduationCap, Layers } from 'lucide-react';
import { hero, highlights } from '../data/content';

export default function Hero() {
  const { image, imageCaption, floating } = hero;

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-navy-950 pt-[76px] pb-36 text-white lg:pb-44"
    >
      {/* Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-br from-navy-950 via-navy-900 to-[#0a1f47]" />
        <div className="bg-blueprint mask-fade-grid absolute inset-0 opacity-70" />
        <div className="pattern-girih absolute inset-0 opacity-[0.05]" />
        <div className="animate-glow absolute -top-40 -start-24 h-[34rem] w-[34rem] rounded-full bg-brand-600/35 blur-[130px]" />
        <div className="animate-glow absolute top-1/3 -end-32 h-[30rem] w-[30rem] rounded-full bg-aqua-500/20 blur-[130px] [animation-delay:-5s]" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-linear-to-t from-navy-950 to-transparent" />
      </div>

      <div className="shell relative grid items-center gap-14 pt-12 pb-6 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pt-16 xl:gap-10">
        {/* Copy */}
        <div className="lg:col-span-7 xl:col-span-6">
          <p className="rise inline-flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-[12.5px] leading-6 font-semibold text-brand-100 backdrop-blur-md">
            <GraduationCap size={16} aria-hidden="true" className="mt-1 shrink-0 text-aqua-300" />
            <span>{hero.badge}</span>
          </p>

          <h1
            id="hero-title"
            className="rise mt-6 text-[2.3rem] leading-[1.5] font-black sm:text-[3.1rem] sm:leading-[1.42] lg:text-[3.25rem] xl:text-[3.85rem] xl:leading-[1.38]"
            style={{ animationDelay: '90ms' }}
          >
            <span className="block">{hero.titleLead}</span>
            <span className="mt-1 block">
              <span className="relative inline-block">
                <span className="text-gradient">{hero.titleHighlight}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  fill="none"
                  className="absolute -bottom-1 start-0 h-2.5 w-full text-aqua-400/90 sm:-bottom-1.5 sm:h-3"
                >
                  <path
                    d="M3 8.5C42 2.5 84 2.5 112 6c26 3.2 54 3 85-2.4"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="draw-underline"
                  />
                </svg>
              </span>{' '}
              {hero.titleTail}
            </span>
          </h1>

          <p
            className="rise mt-7 max-w-xl text-[15px] leading-[2.15] text-mist-200/85 sm:text-base"
            style={{ animationDelay: '190ms' }}
          >
            {hero.description}
          </p>

          <div
            className="rise mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
            style={{ animationDelay: '280ms' }}
          >
            <a href={hero.primaryCta.href} className="btn btn-primary btn-lg group">
              {hero.primaryCta.label}
              <ArrowLeft
                size={18}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-glass btn-lg group">
              <Layers size={18} aria-hidden="true" className="text-aqua-300" />
              {hero.secondaryCta.label}
            </a>
          </div>

          <ul
            className="rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-2.5 text-[13px] text-mist-200/80"
            style={{ animationDelay: '360ms' }}
          >
            {hero.meta.map((item) => (
              <li key={item.label} className="flex items-center gap-2">
                <item.icon size={16} aria-hidden="true" className="text-aqua-300" />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div className="rise relative lg:col-span-5 xl:col-span-6" style={{ animationDelay: '200ms' }}>
          <div className="relative mx-auto w-full max-w-[520px] lg:max-w-[560px] xl:max-w-[580px]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-[2.9rem] border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-7 -z-10 rounded-[3.4rem] bg-linear-to-tr from-brand-600/35 via-transparent to-aqua-400/20 blur-2xl"
            />

            <figure className="relative aspect-[4/4.35] overflow-hidden rounded-[2.25rem] border border-white/10 bg-navy-800 shadow-panel sm:aspect-[5/4.9] lg:aspect-[4/4.45]">
              <img
                src={image.src}
                alt={image.alt}
                width="1200"
                height="1335"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-navy-950/90 via-navy-950/15 to-navy-950/10"
              />

              <span className="absolute top-4 start-4 rounded-full border border-white/15 bg-navy-950/55 px-3 py-1 text-[11px] leading-5 font-semibold text-white/85 backdrop-blur-md">
                {hero.imageNote}
              </span>

              <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-3.5 rounded-2xl border border-white/12 bg-navy-950/55 p-3.5 backdrop-blur-xl sm:inset-x-5 sm:bottom-5 sm:p-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                  <imageCaption.icon size={22} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[14.5px] leading-7 font-extrabold text-white">
                    {imageCaption.title}
                  </span>
                  <span className="block text-[12px] leading-6 text-mist-200/80">
                    {imageCaption.subtitle}
                  </span>
                </span>
              </figcaption>
            </figure>

            {/* Floating cards (decorative accents, desktop only) */}
            <div className="animate-float absolute -top-5 -end-3 hidden items-center gap-3 rounded-2xl bg-white p-3.5 pe-5 text-ink-900 shadow-card sm:flex lg:-end-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <floating.top.icon size={21} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[13.5px] leading-6 font-extrabold">
                  {floating.top.title}
                </span>
                <span className="block text-[11.5px] leading-5 text-copy">
                  {floating.top.subtitle}
                </span>
              </span>
            </div>

            <div className="animate-float-rev absolute bottom-24 -end-4 hidden items-center gap-3 rounded-2xl border border-white/12 bg-navy-900/80 p-3.5 pe-5 text-white shadow-panel backdrop-blur-xl sm:flex lg:-end-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-aqua-400/15 text-aqua-300">
                <floating.bottom.icon size={21} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[13.5px] leading-6 font-extrabold">
                  {floating.bottom.title}
                </span>
                <span className="block text-[11.5px] leading-5 text-mist-200/75">
                  {floating.bottom.subtitle}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick facts bar — overlaps the section boundary */}
      <div className="absolute inset-x-0 bottom-0 z-20 translate-y-1/2">
        <div className="shell">
          <div className="grid grid-cols-2 gap-x-2 gap-y-6 rounded-[2rem] border border-line/70 bg-white p-5 shadow-card sm:p-6 lg:grid-cols-4 lg:gap-0 lg:px-3 lg:py-6">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className={`flex items-center gap-3 px-1 sm:gap-3.5 sm:px-3 lg:px-6 ${
                  index % 2 === 1 ? 'border-s border-line' : ''
                } ${index > 0 ? 'lg:border-s lg:border-line' : ''}`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 sm:h-12 sm:w-12">
                  <item.icon size={21} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13.5px] leading-6 font-extrabold text-ink-900 sm:text-[15px] sm:leading-7">
                    {item.title}
                  </span>
                  <span className="block text-[11.5px] leading-5 text-copy sm:text-[12px] sm:leading-6">
                    {item.subtitle}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
