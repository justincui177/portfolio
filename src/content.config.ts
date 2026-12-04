import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(), order: z.number(), category: z.string(),
    role: z.string(), date: z.string().optional(), status: z.string(),
    summary: z.string(), question: z.string(),
    focus: z.array(z.string()), tools: z.string(), team: z.string(),
    image: z.string().optional(), imageAlt: z.string().optional(),
    imageWidth: z.number().int().positive().optional(), imageHeight: z.number().int().positive().optional(),
    imageFit: z.enum(['cover', 'contain']).optional(), imageLabel: z.string().optional(),
    imageCaption: z.string().optional(), visual: z.enum(['photo','map','placeholder']),
    accent: z.string(), evidence: z.string(),
    sections: z.array(z.object({ id: z.string(), label: z.string() })),
    document: z.string().optional(), play: z.string().optional(),
  }),
});
export const collections = { projects };
