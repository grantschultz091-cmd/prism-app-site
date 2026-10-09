import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per feature. Add a file and it appears on the site;
// set `status: soon` to label it, or delete the file when a feature goes away.
const features = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/features' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      eyebrow: z.string(),
      // Optional: a feature without a screenshot renders as a compact card.
      screenshot: image().optional(),
      screenshotAlt: z.string().optional(),
      audience: z.enum(['runner', 'coach']),
      order: z.number(),
      status: z.enum(['live', 'beta', 'soon']).default('live'),
      points: z.array(z.string()).default([]),
    }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    effective: z.coerce.date(),
  }),
});

export const collections = { features, legal };
