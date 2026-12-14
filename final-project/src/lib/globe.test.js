import { describe, expect, it } from 'vitest';
import { project, shortestTurn, toPoints } from './globe.js';

describe('project', () => {
  it('puts the place we look at in the centre, facing us', () => {
    const point = project(2.3, 48.9, { lng: 2.3, lat: 48.9 });
    expect(point.x).toBeCloseTo(0);
    expect(point.y).toBeCloseTo(0);
    expect(point.z).toBeCloseTo(1);
  });

  it('puts the far side of the globe behind', () => {
    expect(project(180, 0, { lng: 0, lat: 0 }).z).toBeCloseTo(-1);
  });

  it('puts north at the top and east on the right', () => {
    expect(project(0, 45, { lng: 0, lat: 0 }).y).toBeLessThan(0);
    expect(project(45, 0, { lng: 0, lat: 0 }).x).toBeGreaterThan(0);
  });
});

describe('shortestTurn', () => {
  it('crosses the date line instead of going the long way round', () => {
    expect(shortestTurn(170, -170)).toBe(20);
    expect(shortestTurn(-170, 170)).toBe(-20);
  });
});

describe('toPoints', () => {
  it('splits long edges and keeps the ends', () => {
    const points = toPoints([0, 0, 8, 0]);
    expect(points).toEqual([{ lng: 0, lat: 0 }, { lng: 4, lat: 0 }, { lng: 8, lat: 0 }]);
  });
});
