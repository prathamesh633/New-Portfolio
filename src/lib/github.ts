// Contribution data for the GitHub activity section, fetched at build time.
// Falls back to the committed cache (npm run github:cache) if github.com is unreachable,
// so a network blip never fails the build and visitors never call GitHub.
import cache from '../data/github-cache.json';
import { fetchContributions } from './contributions.mjs';

export interface Day {
  date: string;
  level: number;
  count: number;
}

export interface Activity {
  user: string;
  total: number;
  days: Day[];
  fetchedAt: string;
  source: 'live' | 'cache';
}

let pending: Promise<Activity> | undefined;

export function getActivity(user: string): Promise<Activity> {
  pending ??= fetchContributions(user)
    .then((data) => ({ ...data, source: 'live' as const }))
    .catch((error: Error) => {
      console.warn(`GitHub activity: using cached data (${error.message})`);
      return { ...cache, source: 'cache' as const };
    });
  return pending;
}
