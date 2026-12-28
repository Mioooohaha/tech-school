import { ArrowLeft, Info, Sparkles } from 'lucide-react';
import { facilities, facilitiesSection } from '../data/content';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function Facilities() {
  return (
    <section
      id="facilities"
      aria-labelledby="facilities-title"
      className="relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-blueprint mask-fade-grid absolute inset-0 opacity-60" />
        <div className="pattern-girih absolute inset-0 opacity-[0.04]" />
        <div className="animate-glow absolute -top-32 start-1/4 h-[28rem] w-[28rem] rounded-full bg-brand-600/25 blur-[130px]" />
        <div className="absolute -end-24 bottom-0 h-96 w-96 rounded-full bg-aqua-500/15 blur-[120px]" />
      </div>

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={facilitiesSection.eyebrow}
            title={facilitiesSection.title}
            description={facilitiesSection.description}
            tone="dark"
            titleId="facilities-title"
            className="max-w-2xl"
          />

          <Reveal
            delay={220}
            className="flex max-w-sm shrink-0 items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-[12px] leading-[2] text-mist-200/80 backdrop-blur-md"
          >
            <Info size={16} aria-hidden="true" className="mt-1.5 shrink-0 text-aqua-300" />
            <span>{facilitiesSection.note}</span>
          </Reveal>
        </div>

        {/* Bento grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:auto-rows-[248px] lg:grid-cols-4">
          {facilities.map((item, index) => {
            const featured = Boolean(item.featured);
            return (
              <Reveal
                as="article"
                key={item.id}
                delay={(index % 4) * 80}
                y={22}
                className={`group relative isolate overflow-hidden rounded-[1.8rem] border border-white/10 bg-navy-900 ${
                  featured
                    ? 'min-h-[400px] sm:col-span-2 sm:min-h-[420px] lg:col-span-2 lg:row-span-2 lg:min-h-0'
                    : 'min-h-[250px] lg:min-h-0'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width={featured ? '1200' : '640'}
                  height={featured ? '1040' : '520'}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1300ms] ease-smooth group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 -z-10 transition-colors duration-500 ${
                    featured
                      ? 'bg-linear-to-t from-navy-950 via-navy-950/55 to-navy-950/10'
                      : 'bg-linear-to-t from-navy-950 via-navy-950/70 to-navy-950/15'
                  }`}
                />

                <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-5">
                  {featured ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy-950/50 px-3 py-1 text-[11.5px] leading-6 font-bold text-brand-100 backdrop-blur-md">
                      <Sparkles size={13} aria-hidden="true" className="text-aqua-300" />
                      {facilitiesSection.featuredTag}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="rounded-full border border-white/15 bg-navy-950/50 px-2.5 py-1 text-[10.5px] leading-5 font-semibold text-white/85 backdrop-blur-md">
                    {facilitiesSection.imageNote}
                  </span>
                </div>

                <div className="flex h-full flex-col justify-end p-6 sm:p-7">
                  <span
                    className={`flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-aqua-300 backdrop-blur-md transition-all duration-500 group-hover:border-brand-400 group-hover:bg-brand-600 group-hover:text-white ${
                      featured ? 'h-14 w-14' : 'h-11 w-11'
                    }`}
                  >
                    <item.icon size={featured ? 25 : 20} aria-hidden="true" />
                  </span>
                  <h3
                    className={`mt-4 font-black leading-[1.6] text-white ${
                      featured ? 'text-[22px] sm:text-[26px]' : 'text-[17px] sm:text-[18px]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 leading-[2] text-mist-200/85 ${
                      featured ? 'max-w-md text-[13.5px] sm:text-[14.5px]' : 'text-[12.5px]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120} className="mt-10 flex justify-center">
          <a href={facilitiesSection.moreHref} className="btn btn-glass group">
            {facilitiesSection.moreLabel}
            <ArrowLeft
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
