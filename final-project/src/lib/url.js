// Builds a link that works both locally ("/") and on GitHub Pages
// ("/dight340/final-project/"). The deploy workflow sets BASE_URL.
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
