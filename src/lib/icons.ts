// Tool icons from simple-icons, rendered monochrome (currentColor) so they
// stay inside the site palette instead of using brand colours.
import * as icons from 'simple-icons';

type SimpleIcon = { path: string; title: string };
const all = icons as unknown as Record<string, SimpleIcon>;

export function iconPath(slug: string | undefined): string | undefined {
  if (!slug) return undefined;
  return all[`si${slug.charAt(0).toUpperCase()}${slug.slice(1)}`]?.path;
}
