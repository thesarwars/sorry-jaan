/**
 * Deterministic pseudo-randomness.
 *
 * Particle positions have to be identical on the server and on the client,
 * otherwise React throws a hydration mismatch. A seeded generator gives us
 * "scattered" values that are still perfectly reproducible.
 */
export function makeRng(seed: number) {
  let state = seed >>> 0;
  return function next() {
    // mulberry32
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function range(rng: () => number, min: number, max: number) {
  return min + rng() * (max - min);
}
