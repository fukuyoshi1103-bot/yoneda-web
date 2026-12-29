import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).optional().default([]),
    tech: z.array(z.string()).optional().default([]),
    url: z.string().optional(),
    github: z.string().optional(),
    featured: z.boolean().optional().default(false),
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    category: z.enum(['daily', 'travel', 'tech', 'reading', 'other']).optional().default('other'),
    tags: z.array(z.string()).optional().default([]),
  }),
});

export const collections = { works, journal };
