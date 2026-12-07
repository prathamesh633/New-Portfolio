// Refreshes src/data/github-cache.json, the fallback the build uses when
// github.com can't be reached. Run: npm run github:cache
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fetchContributions } from '../src/lib/contributions.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const data = await fetchContributions('prathamesh633');
await writeFile(path.join(ROOT, 'src/data/github-cache.json'), `${JSON.stringify(data)}\n`);
console.log(`Cached ${data.days.length} days, ${data.total} contributions in the last year`);
