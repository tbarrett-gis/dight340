// Helpers for the notes collection. They take the notes as an argument, so
// they can be tested without Astro.
const KIND_ORDER = ['sparks', 'prototypes', 'final'];

// Sparks before Prototypes, then by folder name (s01, s02 … p01, p02 …).
export function sortNotes(notes) {
  return [...notes].sort(
    (a, b) =>
      KIND_ORDER.indexOf(a.data.kind) - KIND_ORDER.indexOf(b.data.kind) ||
      a.id.localeCompare(b.id),
  );
}

// "S02 · Render the Party" → { code: "S02", name: "Render the Party" }
// The dot is optional, because one of the notes leaves it out.
export function splitTitle(title) {
  const match = title.match(/^([SP]\d\d)\s*·?\s*(.+)$/);
  return match ? { code: match[1], name: match[2] } : { code: '', name: title };
}
