import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const events = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/events" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.date(),
    image: z.string().optional(),
    badge: z.string().optional(), // 'NEW', 'HOT' 등
    endDate: z.string().optional(), // 이벤트 종료일
  }),
});

export const collections = {
  'events': events,
};
