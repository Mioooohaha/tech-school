const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

/** Converts Latin digits in a string/number to Persian digits. */
export function toPersianDigits(value) {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

/** Converts Persian/Arabic digits back to Latin digits (used for tel: links). */
export function toLatinDigits(value) {
  return String(value)
    .replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)));
}

/** Builds a safe tel: link from the editable phone string; returns '' when empty. */
export function getPhoneHref(phone) {
  const digits = toLatinDigits(phone ?? '').replace(/[^\d+]/g, '');
  return digits ? `tel:${digits}` : '';
}

/** Current Persian calendar year, e.g. «۱۴۰۵» (no Latin characters). */
export function getPersianYear(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      year: 'numeric',
      timeZone: 'Asia/Tehran',
    })
      .format(date)
      .replace(/[^\u0600-\u06FF]/g, '');
  } catch {
    return '۱۴۰۵';
  }
}

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Smoothly scrolls to an in-page anchor (e.g. "#majors") and updates the URL hash
 * without jumping. Falls back to instant scrolling when reduced motion is preferred.
 */
export function scrollToHash(href, { updateHash = true } = {}) {
  if (!href || !href.startsWith('#')) return;
  const target = document.getElementById(href.slice(1));
  if (!target) return;

  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });

  if (updateHash) {
    window.history.replaceState(null, '', href);
  }
}

/** Copies text to the clipboard with a graceful fallback for older browsers. */
export async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy approach
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}
