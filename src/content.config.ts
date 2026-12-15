import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryKeys } from './categories';

const wishes = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/wishes' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(categoryKeys),
      added: z.coerce.date(),
      want: z.string().optional(),
      photos: z
        .array(z.object({ src: image(), still: image().optional(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      notes: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      got: z.boolean().default(false),
    }),
});

const shops = defineCollection({
  loader: file('./src/content/shops.yaml'),
  schema: z.object({
    order: z.number(),
    group: z.string(),
    note: z.string().optional(),
    shops: z.array(z.object({ name: z.string(), url: z.url(), about: z.string() })),
  }),
});

export const collections = { wishes, shops };
