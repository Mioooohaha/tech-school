import { useCallback, useMemo, useState } from 'react';
import { Images, ZoomIn } from 'lucide-react';
import { gallery, galleryCategories, gallerySection } from '../data/content';
import { toPersianDigits } from '../lib/utils';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import Lightbox from './ui/Lightbox';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categoryLabels = useMemo(
    () => Object.fromEntries(galleryCategories.map((category) => [category.id, category.label])),
    [],
  );

  const counts = useMemo(() => {
    const result = { all: gallery.length };
    galleryCategories.forEach((category) => {
      result[category.id] = gallery.filter((item) => item.category === category.id).length;
    });
    return result;
  }, []);

  const filtered = useMemo(() => {
    const base =
      activeCategory === 'all' ? gallery : gallery.filter((item) => item.category === activeCategory);
    return base.map((item) => ({ ...item, categoryLabel: categoryLabels[item.category] }));
  }, [activeCategory, categoryLabels]);

  const filters = [{ id: 'all', label: gallerySection.allLabel }, ...galleryCategories];

  const handleCategory = (categoryId) => {
    setLightboxIndex(null);
    setActiveCategory(categoryId);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const selectLightbox = useCallback((nextIndex) => setLightboxIndex(nextIndex), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? current : (current - 1 + filtered.length) % filtered.length,
    );
  }, [filtered.length]);
  const showNext = useCallback(() => {
    setLightboxIndex((current) => (current === null ? current : (current + 1) % filtered.length));
  }, [filtered.length]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-dots absolute -start-8 top-24 h-72 w-72 opacity-50 [mask-image:radial-gradient(circle,black,transparent_72%)]" />
        <div className="absolute -end-24 bottom-24 h-80 w-80 rounded-full bg-brand-100/50 blur-[120px]" />
      </div>

      <div className="shell relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <SectionHeading
            eyebrow={gallerySection.eyebrow}
            title={gallerySection.title}
            description={gallerySection.description}
            align="center"
            titleId="gallery-title"
            className="max-w-2xl"
          />
          <Reveal
            delay={240}
            className="mt-5 inline-flex items-start gap-2.5 rounded-2xl border border-line bg-mist-50 px-4 py-2.5 text-start text-[12px] leading-[2] text-copy"
          >
            <Images size={15} aria-hidden="true" className="mt-1.5 shrink-0 text-brand-600" />
            <span>{gallerySection.note}</span>
          </Reveal>
        </div>

        {/* Filters */}
        <Reveal
          delay={120}
          as="div"
          role="group"
          aria-label="دسته‌بندی تصاویر"
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5 sm:mt-10"
        >
          {filters.map((filter) => {
            const active = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => handleCategory(filter.id)}
                aria-pressed={active}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[13px] leading-6 font-bold transition-all duration-300 sm:px-5 ${
                  active
                    ? 'border-brand-600 bg-brand-600 text-white shadow-glow'
                    : 'border-line bg-white text-ink-700 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700'
                }`}
              >
                {filter.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] leading-5 font-bold tabular-nums ${
                    active ? 'bg-white/20 text-white' : 'bg-mist-100 text-copy'
                  }`}
                >
                  {toPersianDigits(counts[filter.id] ?? 0)}
                </span>
              </button>
            );
          })}
        </Reveal>

        {/* Masonry grid */}
        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:mt-12 lg:columns-3 xl:gap-6">
          {filtered.map((item, index) => (
            <button
              key={`${activeCategory}-${item.id}`}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`نمایش بزرگ تصویر: ${item.title}`}
              aria-haspopup="dialog"
              style={{ aspectRatio: item.ratio, animationDelay: `${(index % 6) * 70}ms` }}
              className="animate-gallery-in group relative mb-5 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-[1.6rem] border border-line/70 bg-mist-100 text-start shadow-soft transition-shadow duration-500 hover:shadow-card xl:mb-6"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.08]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-navy-950/85 via-navy-950/10 to-navy-950/20 opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              />

              <span className="absolute top-4 start-4 rounded-full border border-white/15 bg-navy-950/55 px-3 py-1 text-[11px] leading-5 font-bold text-white backdrop-blur-md">
                {item.categoryLabel}
              </span>
              <span
                aria-hidden="true"
                className="absolute top-3.5 end-3.5 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
              >
                <ZoomIn size={18} />
              </span>

              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <span className="min-w-0">
                  <span className="block text-[11px] leading-5 font-bold text-aqua-300">
                    {item.categoryLabel}
                  </span>
                  <span className="mt-0.5 block text-[15px] leading-7 font-extrabold text-white transition-transform duration-500 ease-smooth group-hover:-translate-y-0.5">
                    {item.title}
                  </span>
                </span>
                <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] leading-5 font-semibold text-white/90 backdrop-blur-md">
                  {gallerySection.imageNote}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        items={filtered}
        index={lightboxIndex}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
        onSelect={selectLightbox}
      />
    </section>
  );
}
