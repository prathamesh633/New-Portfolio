// The commit this build was made from, shown in the footer.
import { execSync } from 'node:child_process';
import { person } from '../data/site';

function sha(): string {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA;
  try {
    return execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim();
  } catch {
    return 'local';
  }
}

const full = sha();
export const build = {
  sha: full,
  shortSha: full.slice(0, 7),
  date: new Date().toISOString().slice(0, 10),
  commitUrl: `${person.sourceRepo}/commit/${full}`,
};
