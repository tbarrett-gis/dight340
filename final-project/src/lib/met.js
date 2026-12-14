// Everything that knows how the Met Collection API works.
// API docs: https://metmuseum.github.io/
const API = 'https://collectionapi.metmuseum.org/public/collection';

// Each category is a set of search filters, by type of object instead of
// by place. isHighlight keeps to works the museum has marked as important.
export const CATEGORIES = [
  { id: 'paintings', label: 'Paintings', filters: { medium: 'Paintings', isHighlight: true } },
  { id: 'sculpture', label: 'Sculpture', filters: { medium: 'Sculpture', isHighlight: true } },
  { id: 'ceramics', label: 'Ceramics', filters: { medium: 'Ceramics', isHighlight: true } },
  { id: 'textiles', label: 'Textiles', filters: { medium: 'Textiles', isHighlight: true } },
  { id: 'jewelry', label: 'Jewelry', filters: { medium: 'Jewelry', isHighlight: true } },
  { id: 'photographs', label: 'Photographs', filters: { medium: 'Photographs', isHighlight: true } },
  { id: 'armor', label: 'Arms and Armor', filters: { departmentId: 4, isHighlight: true } },
  { id: 'instruments', label: 'Musical Instruments', filters: { departmentId: 18, isHighlight: true } },
];

// Turns filters into a search address. We only ever ask for public-domain
// works that have a picture.
export function searchUrl(filters) {
  const params = new URLSearchParams({
    q: '*',
    ...filters,
    hasImages: true,
    isPublicDomain: true,
  });
  return `${API}/v1.1/search?${params}`;
}

export function objectUrl(id) {
  return `${API}/v1/objects/${id}`;
}

// Keeps only the fields our pages show. Returns null if the record can't be
// shown: no picture, or not in the public domain.
export function toArtwork(record) {
  if (!record?.primaryImageSmall || !record.isPublicDomain) return null;
  const facts = [
    { label: 'Artist', value: record.artistDisplayName },
    { label: 'Culture', value: record.culture },
    { label: 'Date', value: record.objectDate },
    { label: 'Medium', value: record.medium },
    { label: 'Credit', value: record.creditLine },
  ];
  return {
    id: record.objectID,
    title: record.title || 'Untitled',
    image: record.primaryImageSmall,
    url: record.objectURL,
    // Many records leave some fields blank, so drop the empty ones.
    facts: facts.filter((fact) => fact.value),
  };
}

// Returns the JSON, or null for a 404. Any other problem throws.
export async function getJson(address, fetchFn = fetch) {
  const response = await fetchFn(address);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`The Met API answered ${response.status}`);
  return response.json();
}

export async function findIds(filters, fetchFn = fetch) {
  const results = await getJson(searchUrl(filters), fetchFn);
  // With no matches the API sends objectIDs: null, not an empty list.
  return results?.objectIDs ?? [];
}

export async function getArtwork(id, fetchFn = fetch) {
  return toArtwork(await getJson(objectUrl(id), fetchFn));
}

// Picks works at random until one can be shown. Search results sometimes
// include ids whose record is missing (404), so one try isn't enough.
export async function drawArtwork(ids, { skipId, fetchFn = fetch, random = Math.random, tries = 6 } = {}) {
  // Leave out the work already on screen, unless it's the only one.
  const others = ids.filter((id) => id !== skipId);
  const pool = others.length > 0 ? others : [...ids];
  for (let i = 0; i < tries && pool.length > 0; i += 1) {
    const [id] = pool.splice(Math.floor(random() * pool.length), 1);
    const artwork = await getArtwork(id, fetchFn);
    if (artwork) return artwork;
  }
  return null;
}

// Returns a message to show the visitor, or '' if the search is fine.
export function checkSearch(text) {
  const term = text.trim();
  if (term === '') return 'Type something to search for, such as "horse".';
  if (term.length < 3) return 'Type at least 3 letters.';
  return '';
}
