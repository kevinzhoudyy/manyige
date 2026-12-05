import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const works = defineCollection({
  loader: glob({ base: './src/content/works', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['miniprogram', 'web', 'ios', 'other']),
    status: z.enum(['online', 'building', 'archived']),
    year: z.number(),
    summary: z.string(),
    cover: z.string().optional(),
    coverTone: z.enum(['clay', 'sky', 'moss', 'sand', 'plum', 'ink']).default('clay'),
    screenshots: z.array(z.string()).default([]),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().optional(),
          qr: z.string().optional(),
        }),
      )
      .default([]),
    stack: z.array(z.string()).default([]),
    role: z.string().optional(),
    featured: z.boolean().default(false),
    detail: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    platform: z.enum(['wechat', 'xhs', 'site']),
    summary: z.string(),
    externalUrl: z.string().optional().default(''),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { works, notes };
