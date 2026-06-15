/**
 * Lightweight unique-id generator. We avoid pulling in a uuid dependency; this
 * is collision-safe enough for a single-device local store.
 */
let counter = 0;

export function createId(prefix = 'id'): string {
  counter = (counter + 1) % 1_000_000;
  const time = Date.now().toString(36);
  const rand = Math.floor(Math.random() * 1e9).toString(36);
  return `${prefix}_${time}${counter.toString(36)}${rand}`;
}
