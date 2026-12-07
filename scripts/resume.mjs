// Prints the built résumé page to public/Prathamesh-Bhujade-Resume.pdf.
// Run after editing the résumé content: npm run build && npm run resume
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { chrome } from './chrome.mjs';
import { serveDist } from './serve-dist.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const PORT = 4399;
const output = path.join(ROOT, 'public/Prathamesh-Bhujade-Resume.pdf');
const server = await serveDist(PORT);

try {
  // Async, so this process's server can answer Chrome's requests while it prints.
  await promisify(execFile)(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--print-to-pdf=${output}`,
    `http://localhost:${PORT}/New-Portfolio/resume/`,
  ], { timeout: 60_000 });
  console.log(`Wrote ${path.relative(ROOT, output)}`);
} finally {
  server.close();
}
