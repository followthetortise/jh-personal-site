import { defineCollection, z } from 'astro:content';

const til = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    publishDate: z.date(),
    tags: z.array(z.string()).optional(),
  }),
});

const random = defineCollection({
  type: 'content',
  schema: z.object({
    id: z.number(),
    title: z.string().optional(),
    publishDate: z.date(),
    category: z.enum(['til', 'photo', 'idea', 'question', 'note']),
  }),
});

export const collections = { til, random };
