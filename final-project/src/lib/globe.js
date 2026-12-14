// The maths behind the globe. No drawing happens here.
const RADIANS = Math.PI / 180;

// Orthographic projection: how a point on Earth looks from far away.
// view is the { lng, lat } at the centre of the globe. x and y run from -1 to 1
// (y points down, as on a screen). z is above 0 when the point faces us.
// Formula: https://mathworld.wolfram.com/OrthographicProjection.html
export function project(lng, lat, view) {
  const turn = (lng - view.lng) * RADIANS;
  const phi = lat * RADIANS;
  const tilt = view.lat * RADIANS;
  return {
    x: Math.cos(phi) * Math.sin(turn),
    y: -(Math.cos(tilt) * Math.sin(phi) - Math.sin(tilt) * Math.cos(phi) * Math.cos(turn)),
    z: Math.sin(tilt) * Math.sin(phi) + Math.cos(tilt) * Math.cos(phi) * Math.cos(turn),
  };
}

// The shortest way round from one longitude to another, from -180 to 180.
export function shortestTurn(from, to) {
  return ((((to - from + 180) % 360) + 360) % 360) - 180;
}

// Starts slowly, speeds up, and slows down again. t runs from 0 to 1.
export function ease(t) {
  return t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
}

// Adds points along long borders so they curve with the globe.
// Takes [lng, lat, lng, lat, …] and returns a list of { lng, lat }.
export function toPoints(ring, maxStep = 4) {
  const points = [];
  for (let i = 0; i < ring.length; i += 2) {
    const point = { lng: ring[i], lat: ring[i + 1] };
    const last = points.at(-1);
    if (last) {
      const longest = Math.max(Math.abs(point.lng - last.lng), Math.abs(point.lat - last.lat));
      const steps = Math.ceil(longest / maxStep);
      for (let s = 1; s < steps; s += 1) {
        points.push({
          lng: last.lng + ((point.lng - last.lng) * s) / steps,
          lat: last.lat + ((point.lat - last.lat) * s) / steps,
        });
      }
    }
    points.push(point);
  }
  return points;
}
