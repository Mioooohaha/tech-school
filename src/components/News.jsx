import { useState } from 'react';
import { ArrowLeft, CalendarDays, Info } from 'lucide-react';
import { news, newsSection } from '../data/content';
import { scrollToHash } from '../lib/utils';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import Modal from './ui/Modal';

function SampleChip({ light = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] leading-5 font-bold backdrop-blur-md ${
        light
          ? 'border border-white/25 bg-navy-950/55 text-white'
          : 'bg-white/90 text-ink-900 shadow-sm'
      }`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-aqua-400" />
      {newsSection.sampleChip}
    </span>
  );
}

export default function News() {
  const [activeItem, setActiveItem] = useState(null);
  const featured = news.find((item) => item.featured) ?? news[0];
  const others = news.filter((item) => item.id !== featured.id);

  const goToContact = (event) => {
    event.preventDefault();
    setActiveItem(null);
    window.setTimeout(() => scrollToHash('#contact'), 90);
  };

  return (
    <section
      id="news"
      aria-labelledby="news-title"
      className="relative overflow-hidden bg-mist-50 py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-dots absolute end-0 top-20 h-72 w-72 opacity-50 [mask-image:radial-gradient(circle,black,transparent_72%)]" />
        <div className="absolute -start-24 bottom-16 h-80 w-80 rounded-full bg-brand-100/60 blur-[120px]" />
      </div>

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={newsSection.eyebrow}
            title={newsSection.title}
            description={newsSection.description}
            titleId="news-title"
            className="max-w-2xl"
          />

          <Reveal
            delay={200}
            className="flex max-w-sm shrink-0 items-start gap-3 rounded-2xl border border-brand-200/70 bg-white p-4 text-[12px] leading-[2] text-ink-700 shadow-soft"
          >
            <Info size={16} aria-hidden="true" className="mt-1.5 shrink-0 text-brand-600" />
            <span>{newsSection.notice}</span>
          </Reveal>
        </div>

        {/* Featured story */}
        <Reveal
          as="article"
          delay={80}
          className="group mt-12 grid overflow-hidden rounded-[2.2rem] border border-line/80 bg-white shadow-soft transition-shadow duration-500 hover:shadow-card lg:mt-14 lg:grid-cols-12"
        >
          <div className="relative min-h-[270px] overflow-hidden bg-mist-100 sm:min-h-[340px] lg:col-span-6 lg:min-h-[440px]">
            <img
              src={featured.image}
              alt={featured.imageAlt}
              width="1200"
              height="880"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.05]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-navy-950/45 via-transparent to-navy-950/10"
            />
            <span className="absolute top-5 start-5">
              <SampleChip />
            </span>
          </div>

          <div className="flex flex-col p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] leading-6 text-copy">
              <span className="rounded-full bg-brand-50 px-3 py-1 font-bold text-brand-700">
                {featured.kind}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={14} aria-hidden="true" className="text-brand-600" />
                {featured.date}
              </span>
            </div>

            <h3 className="mt-4 text-[21px] leading-[1.65] font-black text-ink-900 sm:text-[24px] lg:text-[27px]">
              {featured.title}
            </h3>
            <p className="mt-3.5 text-[14px] leading-[2.1] text-copy sm:text-[14.5px]">
              {featured.excerpt}
            </p>

            <div className="mt-auto pt-7">
              <button
                type="button"
                onClick={() => setActiveItem(featured)}
                aria-haspopup="dialog"
                className="btn btn-primary btn-sm group/btn"
              >
                {newsSection.readCta}
                <ArrowLeft
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/btn:-translate-x-1"
                />
              </button>
            </div>
          </div>
        </Reveal>

        {/* More news */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {others.map((item, index) => (
            <Reveal
              as="article"
              key={item.id}
              delay={index * 90}
              className="group flex flex-col overflow-hidden rounded-[1.8rem] border border-line/80 bg-white shadow-soft transition-all duration-500 ease-smooth hover:-translate-y-1.5 hover:shadow-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-mist-100">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width="880"
                  height="550"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-smooth group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-navy-950/35 via-transparent to-transparent"
                />
                <span className="absolute top-4 start-4">
                  <SampleChip />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] leading-6 text-copy">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={13} aria-hidden="true" className="text-brand-600" />
                    {item.date}
                  </span>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-fog" />
                  <span className="font-bold text-brand-700">{item.kind}</span>
                </div>

                <h3 className="mt-2.5 text-[16.5px] leading-[1.85] font-extrabold text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-[13px] leading-[2.05] text-copy">{item.excerpt}</p>

                <div className="mt-5 border-t border-line/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    aria-haspopup="dialog"
                    className="group/btn inline-flex cursor-pointer items-center gap-2 text-[13px] leading-7 font-extrabold text-brand-700 transition-colors duration-200 hover:text-brand-800"
                  >
                    {newsSection.readCta}
                    <ArrowLeft
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover/btn:-translate-x-1"
                    />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Article modal */}
      <Modal
        open={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        eyebrow={activeItem ? `${activeItem.kind} · ${newsSection.sampleChip}` : ''}
        title={activeItem?.title ?? ''}
      >
        {activeItem && (
          <article>
            <div className="relative aspect-[16/8] overflow-hidden rounded-2xl bg-mist-100">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                width="1320"
                height="660"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 start-3">
                <SampleChip />
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] leading-6 text-copy">
              <span className="rounded-full bg-brand-50 px-3 py-1 font-bold text-brand-700">
                {activeItem.kind}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={14} aria-hidden="true" className="text-brand-600" />
                {activeItem.date}
              </span>
            </div>

            <p className="mt-4 flex items-start gap-2.5 rounded-2xl border border-brand-200/70 bg-brand-50/70 p-4 text-[12.5px] leading-[2] text-ink-700">
              <Info size={16} aria-hidden="true" className="mt-1 shrink-0 text-brand-600" />
              <span>{newsSection.modalNotice}</span>
            </p>

            <div className="mt-5 space-y-3.5">
              {activeItem.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-[14px] leading-[2.15] text-ink-700">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row">
              <a href="#contact" onClick={goToContact} className="btn btn-primary flex-1">
                تماس با هنرستان
              </a>
              <button type="button" onClick={() => setActiveItem(null)} className="btn btn-outline">
                بستن
              </button>
            </div>
          </article>
        )}
      </Modal>
    </section>
  );
}
