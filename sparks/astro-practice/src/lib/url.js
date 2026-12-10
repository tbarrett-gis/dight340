// Builds a link that works both locally ("/") and on GitHub Pages
// ("/dight340/sparks/astro-practice/"). The deploy workflow sets BASE_URL.
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

// The course hub (the repo's top-level index.html), at /dight340/ on
// GitHub Pages. This site is deployed two folders below it
// (/dight340/sparks/astro-practice/), so going up two folders reaches it.
// `npm run dev` only serves this folder, so the hub doesn't exist locally;
// while developing (import.meta.env.DEV is true) we link to the live hub.
export const HUB_URL = import.meta.env.DEV
  ? 'https://tbarrett-gis.github.io/dight340/'
  : url('../../');
