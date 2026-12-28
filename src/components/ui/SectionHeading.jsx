import Reveal from './Reveal';

/**
 * Shared section intro: eyebrow pill, display heading and optional description.
 * `tone="dark"` is meant for navy backgrounds, `tone="light"` for white/gray ones.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'start',
  tone = 'light',
  className = '',
  titleId,
  children,
}) {
  const dark = tone === 'dark';
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && (
        <Reveal as="p" className={dark ? 'eyebrow-pill-light' : 'eyebrow-pill'}>
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-aqua-400' : 'bg-brand-500'}`}
          />
          {eyebrow}
        </Reveal>
      )}

      <Reveal
        as="h2"
        id={titleId}
        delay={90}
        className={`mt-4 ${dark ? 'h-section-light' : 'h-section'}`}
      >
        {title}
      </Reveal>

      {description && (
        <Reveal
          as="p"
          delay={170}
          className={`mt-4 text-[15px] leading-[2.05] sm:text-base ${dark ? 'text-fog' : 'text-copy'}`}
        >
          {description}
        </Reveal>
      )}

      {children}
    </div>
  );
}
