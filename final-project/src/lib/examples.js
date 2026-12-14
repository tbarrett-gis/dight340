import { getCollection } from 'astro:content';
import { url } from './url.js';

export async function getSortedExamples() {
  const examples = await getCollection('examples');
  return examples.sort((a, b) => a.data.order - b.data.order);
}

// The few plain values the globe and the lists need from each example.
export function toProject({ id, data }) {
  const { title, kind, place, lat, lng, color } = data;
  return { id, title, kind, place, lat, lng, color, href: url(`collections/${id}/`) };
}
