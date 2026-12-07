// Renders scripts/og-card.html to src/assets/img/og.png (1200x630) with headless Chrome.
// Run after changing the card: npm run og (set CHROME_PATH if Chrome isn't found).
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chrome } from './chrome.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const output = path.join(ROOT, 'src/assets/img/og.png');
execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--virtual-time-budget=2000',
  '--window-size=1200,630',
  `--screenshot=${output}`,
  pathToFileURL(path.join(ROOT, 'scripts/og-card.html')).href,
]);
console.log(`Wrote ${path.relative(ROOT, output)}`);
