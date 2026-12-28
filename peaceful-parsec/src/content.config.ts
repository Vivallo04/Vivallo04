import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const research = defineCollection({
  // Files starting with "_" (like _template.md) are not published.
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['paper', 'post']),
    topics: z.array(z.enum(['ai', 'music'])).min(1),
    draft: z.boolean().default(false),
    authors: z.string().optional(),
    venue: z.string().optional(),
    pdf: z.string().optional(),
    link: z.url().optional(),
    code: z.url().optional(),
  }),
});

export const collections = { research };
