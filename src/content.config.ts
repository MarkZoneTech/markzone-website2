import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const CATEGORIES = {
  'retail-tips': 'Retail tips',
  'salon-business': 'Salon business',
  'business-growth': 'Business growth',
  'technology': 'Technology',
  'markzone-news': 'MarkZone news',
  'tutorials': 'Video tutorials',
  'e-invoicing-in-emirates': 'E-Invoicing in Emirates',
} as const;

const post = z.object({
  title: z.string(),
  description: z.string().max(160),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  category: z.enum(Object.keys(CATEGORIES) as [keyof typeof CATEGORIES, ...(keyof typeof CATEGORIES)[]]),
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
  product: z.enum(['oxpos', 'zainaapp', 'texpos', 'markzone-manager', 'markzone-wms', 'websites', 'custom-software', 'none']).default('none'),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  draft: z.boolean().default(false),
  /** Video tutorial fields (category: tutorials). */
  video: z.object({
    id: z.string(),                       // YouTube video id
    duration: z.number().int(),           // seconds
    uploaded: z.string(),                 // ISO date-time of the YouTube upload
    series: z.enum(['oxpos', 'texpos', 'zainaapp']).optional(),   // tutorials only; leave out for a video on a normal blog post
    lesson: z.number().int().optional(),  // order inside the series
    group: z.string().optional(),         // learning-path key (see src/data/tutorials.ts)
    vertical: z.boolean().default(false), // true for 9:16 videos (player opens in a vertical frame)
    chapters: z.array(z.object({ t: z.string(), label: z.string() })).default([]),
  }).optional(),
});

/** MarkZone Manager user manual: one topic per file, same file name in en/ and ar/. Sections are in src/data/manager-guide.ts. */
export const GUIDE_SECTIONS = ['start', 'sales', 'purchases', 'banking', 'inventory', 'contracts', 'vat', 'payroll', 'accounting', 'reports', 'settings'] as const;
const guideTopic = z.object({
  title: z.string(),
  description: z.string().min(70).max(160),
  section: z.enum(GUIDE_SECTIONS),
  order: z.number().int(),
  updated: z.coerce.date(),
  draft: z.boolean().default(false),
});

export const collections = {
  blog: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/blog/en' }), schema: post }),
  blogAr: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/blog/ar' }), schema: post }),
  guide: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/manager-guide/en' }), schema: guideTopic }),
  guideAr: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/manager-guide/ar' }), schema: guideTopic }),
};
