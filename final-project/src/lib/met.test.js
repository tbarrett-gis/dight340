import { describe, expect, it } from 'vitest';
import { checkSearch, drawArtwork, findIds, searchUrl, toArtwork } from './met.js';

const record = {
  objectID: 435702,
  title: 'The Horse Fair',
  artistDisplayName: 'Rosa Bonheur',
  culture: '',
  objectDate: '1852–55',
  medium: 'Oil on canvas',
  creditLine: 'Gift of Cornelius Vanderbilt, 1887',
  primaryImageSmall: 'https://images.metmuseum.org/horse.jpg',
  objectURL: 'https://www.metmuseum.org/art/collection/search/435702',
  isPublicDomain: true,
};

// A stand-in for fetch: it answers from a list we write, so no test needs the network.
const fakeFetch = (answers) => async (address) => {
  const id = address.split('/').pop();
  const answer = answers[id];
  return answer
    ? { ok: true, status: 200, json: async () => answer }
    : { ok: false, status: 404, json: async () => ({}) };
};

describe('searchUrl', () => {
  it('uses the v1.1 search and asks only for public-domain works with images', () => {
    const address = new URL(searchUrl({ departmentId: 11 }));
    expect(address.pathname).toBe('/public/collection/v1.1/search');
    expect(address.searchParams.get('departmentId')).toBe('11');
    expect(address.searchParams.get('hasImages')).toBe('true');
    expect(address.searchParams.get('isPublicDomain')).toBe('true');
  });
});

describe('toArtwork', () => {
  it('keeps the fields the page shows and drops blank ones', () => {
    const artwork = toArtwork(record);
    expect(artwork.title).toBe('The Horse Fair');
    expect(artwork.facts.map((fact) => fact.label)).toEqual(['Artist', 'Date', 'Medium', 'Credit']);
  });

  it('returns null when a work has no picture or is not public domain', () => {
    expect(toArtwork({ ...record, primaryImageSmall: '' })).toBeNull();
    expect(toArtwork({ ...record, isPublicDomain: false })).toBeNull();
    expect(toArtwork(null)).toBeNull();
  });
});

describe('findIds', () => {
  it('turns the null the API sends for no matches into an empty list', async () => {
    const fetchFn = async () => ({ ok: true, status: 200, json: async () => ({ total: 0, objectIDs: null }) });
    expect(await findIds({ q: 'zzz' }, fetchFn)).toEqual([]);
  });

  it('throws when the API is down', async () => {
    const fetchFn = async () => ({ ok: false, status: 500 });
    await expect(findIds({ q: 'horse' }, fetchFn)).rejects.toThrow('500');
  });
});

describe('drawArtwork', () => {
  it('skips a missing record and draws again', async () => {
    const fetchFn = fakeFetch({ 435702: record });
    const artwork = await drawArtwork([1, 435702], { fetchFn, random: () => 0 });
    expect(artwork.id).toBe(435702);
  });

  it('does not repeat the work already on screen', async () => {
    const fetchFn = fakeFetch({ 1: { ...record, objectID: 1 }, 2: { ...record, objectID: 2 } });
    const artwork = await drawArtwork([1, 2], { fetchFn, skipId: 1, random: () => 0 });
    expect(artwork.id).toBe(2);
  });

  it('returns null when nothing can be shown', async () => {
    expect(await drawArtwork([1, 2], { fetchFn: fakeFetch({}) })).toBeNull();
    expect(await drawArtwork([])).toBeNull();
  });
});

describe('checkSearch', () => {
  it('explains what is wrong, or returns an empty string', () => {
    expect(checkSearch('   ')).toContain('Type something');
    expect(checkSearch('ab')).toContain('3 letters');
    expect(checkSearch('horse')).toBe('');
  });
});
