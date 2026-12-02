import { defineCollection, z } from 'astro:content';
const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(), description: z.string(),
    category: z.enum(['nails','hair','trends','tutorials','journal']),
    tags: z.array(z.string()).min(3).max(8),
    author: z.string(), pubDate: z.coerce.date(), updatedDate: z.coerce.date().optional(),
    cover: z.string(), coverAlt: z.string(), readingTime: z.number(),
    status: z.enum(['published','draft']).default('published'),
    featured: z.boolean().default(false), deck: z.string().optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});
export const collections = { articles };
