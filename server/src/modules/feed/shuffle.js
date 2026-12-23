import { sha256 } from '../../utils/crypto.js';

/** Random order that stays identical for one seed, so paging never repeats tiles. */
export function seededShuffle(items, seed, keyOf = String) {
  return items
    .map((item) => [sha256(`${seed}:${keyOf(item)}`), item])
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([, item]) => item);
}
