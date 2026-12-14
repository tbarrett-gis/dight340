import { expect, it } from 'vitest';
import { sortNotes, splitTitle } from './notes.js';

it('splits a title with or without the dot', () => {
  expect(splitTitle('S02 · Render the Party')).toEqual({ code: 'S02', name: 'Render the Party' });
  expect(splitTitle('S12 Data Island')).toEqual({ code: 'S12', name: 'Data Island' });
  expect(splitTitle('Something else')).toEqual({ code: '', name: 'Something else' });
});

it('puts Sparks before Prototypes, each in order', () => {
  const note = (id, kind) => ({ id, data: { kind } });
  const sorted = sortNotes([note('p01', 'prototypes'), note('s02', 'sparks'), note('s01', 'sparks')]);
  expect(sorted.map((n) => n.id)).toEqual(['s01', 's02', 'p01']);
});
