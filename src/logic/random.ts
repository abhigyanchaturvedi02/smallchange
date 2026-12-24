export type Random = () => number;
/** A small seeded generator, so any game can be replayed exactly in a test. */
export function seeded(seed: number): Random {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const newSeed = () => Math.floor(Math.random() * 4294967296);
export const pick = <T>(items: readonly T[], random: Random): T => items[Math.floor(random() * items.length)]!;
export const between = (low: number, high: number, random: Random) => low + random() * (high - low);
/** A bell-curve draw with mean 0 and spread 1. */
export const normal = (random: Random) => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
