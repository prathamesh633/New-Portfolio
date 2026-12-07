// Small helpers shared by components.

const PLACEHOLDER = /\[(?:ADD|CONFIRM)\b[^\]]*\]/g;

/** Wraps [ADD …] / [CONFIRM …] markers in a visible placeholder span. Input is trusted site content. */
export function rich(text: string): string {
  return text
    .replace(/&(?![a-z]+;|#\d+;)/gi, '&amp;')
    .replace(PLACEHOLDER, (match) => `<span class="ph">${match}</span>`);
}

/** True when the whole value is still a placeholder. */
export function isPlaceholder(text: string): boolean {
  return /^\[(?:ADD|CONFIRM)\b[^\]]*\]$/.test(text.trim());
}

/** Removes HTML tags, for meta tags and aria labels. */
export function plain(text: string): string {
  return text.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
}

/** Site-relative URL that respects the deploy base path (/New-Portfolio/). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2025-09" → "Sep 2025"; null → "Present". */
export function month(value: string | null): string {
  if (!value) return 'Present';
  const [year, m] = value.split('-').map(Number);
  return `${MONTHS[m - 1]} ${year}`;
}

/** Whole months between two YYYY-MM values (end null = now), inclusive of the start month. */
export function monthsBetween(start: string, end: string | null): number {
  const [sy, sm] = start.split('-').map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  // Inclusive: Sep–Nov counts as 3 months.
  return (ey - sy) * 12 + (em - sm) + 1;
}
