// Finds a local Chrome for headless rendering (set CHROME_PATH to override).
import { existsSync } from 'node:fs';

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];

export const chrome = candidates.find((candidate) => candidate && existsSync(candidate));
if (!chrome) throw new Error('Chrome not found: set CHROME_PATH');
