import { getCollection } from 'astro:content';

// getCollection() promises no order, so we set one ourselves:
// Sparks before Prototypes, then by folder name (s01, s02 … p01, p02 …).
// The folder numbers are zero-padded, so comparing them as text works.
const KIND_ORDER = ['sparks', 'prototypes'];

export async function getSortedNotes() {
  const notes = await getCollection('notes');
  return notes.sort(
    (a, b) =>
      KIND_ORDER.indexOf(a.data.kind) - KIND_ORDER.indexOf(b.data.kind) ||
      a.id.localeCompare(b.id),
  );
}

// "S02 · Render the Party" → { code: "S02", name: "Render the Party" }
export function splitTitle(title) {
  const [code, ...rest] = title.split(' · ');
  return rest.length > 0
    ? { code, name: rest.join(' · ') }
    : { code: '', name: title };
}

// How each kind is labelled on the "record sleeve".
export const SIDES = {
  sparks: { side: 'Side A', label: 'Sparks' },
  prototypes: { side: 'Side B', label: 'Prototypes' },
};
