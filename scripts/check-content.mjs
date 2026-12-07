// Content gate: fails if any built page still contains an [ADD …] or
// [CONFIRM …] placeholder (rendered as class="ph"). CI runs it before a
// deploy, so unfinished details can't reach the live site.
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve(import.meta.dirname, '..', 'dist');
const PLACEHOLDER = /class="ph"/g;

const files = (await readdir(DIST, { recursive: true })).filter((file) => file.endsWith('.html'));
let total = 0;

for (const file of files.sort()) {
  const count = ((await readFile(path.join(DIST, file), 'utf8')).match(PLACEHOLDER) ?? []).length;
  if (!count) continue;
  total += count;
  console.log(`  ${file.split(path.sep).join('/')}: ${count}`);
}

if (total) {
  console.error(`Content gate failed: ${total} placeholder(s) to replace with real content before deploying.`);
  process.exit(1);
}
console.log(`Content gate passed: ${files.length} pages, no placeholders.`);
