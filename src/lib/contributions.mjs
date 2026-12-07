// Reads a user's public contribution calendar from github.com (no token needed).
// Used at build time by the site and by `npm run github:cache`.

/**
 * @typedef {{ date: string, level: number, count: number }} Day
 * @typedef {{ user: string, total: number, days: Day[], fetchedAt: string }} Contributions
 */

/** @param {string} user @returns {Promise<Contributions>} */
export async function fetchContributions(user) {
  const response = await fetch(`https://github.com/users/${user}/contributions`, {
    headers: { 'User-Agent': 'portfolio-build' },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub responded ${response.status}`);
  const html = await response.text();

  const counts = new Map();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const match = text.match(/^(\d+) contributions?/);
    counts.set(id, match ? Number(match[1]) : 0);
  }

  const days = [];
  for (const [cell] of html.matchAll(/<td[^>]*data-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/data-date="([^"]+)"/)[1];
    const level = Number(cell.match(/data-level="(\d)"/)?.[1] ?? 0);
    const id = cell.match(/\bid="([^"]+)"/)?.[1];
    days.push({ date, level, count: counts.get(id) ?? 0 });
  }
  if (!days.length) throw new Error('No contribution data found in the page');

  days.sort((a, b) => a.date.localeCompare(b.date));
  const total = Number(html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1].replace(/,/g, '') ?? 0);
  return { user, total, days, fetchedAt: new Date().toISOString() };
}
