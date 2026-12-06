import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date().optional(),
    pubDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    featuredImagePreview: z.string().optional(),
  }).refine((data) => data.date || data.pubDate, {
    message: 'Provide a valid date or pubDate.',
    path: ['date'],
  }).transform((data) => ({ ...data, date: (data.date ?? data.pubDate)! })),
});
export const collections = { posts };
