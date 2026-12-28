import { getCollection } from 'astro:content';

/** Set to `true` to bring the research section back. */
export const SHOW_RESEARCH: boolean = false;

/** Newest first. Drafts are visible in `dev` only. */
export async function getEntries() {
  if (!SHOW_RESEARCH) return [];
  const entries = await getCollection('research', ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

export const topicLabels = { ai: 'AI', music: 'Music' } as const;
