import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { notesLoader } from './notes-loader.js';

// One required NOTES.md section: it must exist AND have text in it.
// The two messages end up in the build error, so they name the section.
function section(name) {
  return z
    .string({ error: `${name} is missing` })
    .min(1, `${name} is empty`);
}

const notes = defineCollection({
  loader: notesLoader,
  schema: z.object({
    title: z.string().min(1, 'Title is missing'),
    kind: z.enum(['sparks', 'prototypes']),
    intent: section('Intent'),
    aiUse: section('AI use'),
    decisions: section('Accepted / changed / rejected'),
    digDeeper: section('Dig deeper'),
    openQuestions: section('Open questions'),
  }),
});

export const collections = { notes };
