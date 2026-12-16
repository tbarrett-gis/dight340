import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { notesLoader } from './notes-loader.js';

// Text that must be there and can't be blank. The name shows up in the build error.
const text = (name) => z.string({ error: `${name} is missing` }).min(1, `${name} is empty`);

// One Markdown file per example, in src/content/examples/.
const examples = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/examples' }),
  schema: ({ image }) => {
    // A picture always travels with its alt text and its credit.
    const picture = z.object({
      src: image(),
      alt: text('Image alt text'),
      credit: text('Image credit'),
      creditUrl: z.url().optional(),
    });
    return z.object({
      title: text('Title'),
      kind: text('Kind of DH'),
      projectUrl: z.url(),
      projectLinkText: text('Project link text'),
      order: z.number(),
      color: z.enum(['coral', 'yellow', 'green']),
      place: text('Place'),
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
      cover: picture,
      // Who made the pictures inside the text. Shown on the Credits page.
      picturesCredit: z.string().optional(),
      // "full" shows pictures in the text at full width, "wrap" beside the text.
      pictures: z.enum(['full', 'wrap']).default('full'),
      sources: z.array(z.object({ title: text('Source title'), url: z.url() })).min(1),
      // Only for the Met: the first artwork to show, fetched when the site is built.
      metObjectId: z.number().optional(),
    });
  },
});

// Every Spark and Prototype NOTES.md, found by the course's loader (S11).
const notes = defineCollection({
  loader: notesLoader,
  schema: z.object({
    title: text('Title'),
    kind: z.enum(['sparks', 'prototypes', 'final']),
    intent: text('Intent'),
    aiUse: text('AI use'),
    decisions: text('Accepted / changed / rejected'),
    digDeeper: text('Dig deeper'),
    openQuestions: text('Open questions'),
  }),
});

export const collections = { examples, notes };
