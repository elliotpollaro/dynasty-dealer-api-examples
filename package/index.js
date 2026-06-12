/**
 * dynasty-dealer-values — client for the free Dynasty Dealer values API.
 * Values are computed from 672,000+ real Sleeper trades. No API key.
 *
 * Data license: free for any use with a visible link to https://www.dynastydealer.com
 * ("Values by Dynasty Dealer") wherever the values appear.
 */

const API = 'https://www.dynastydealer.com/api/player-values';
const CACHE_MS = 60 * 60 * 1000; // values change at most a few times a day

const cache = new Map();

function buildUrl({ position, perSlot, format, scoring, superflex } = {}) {
  const params = new URLSearchParams();
  if (position) params.set('position', position);
  if (perSlot) params.set('perSlot', 'true');
  if (format === 'redraft') {
    params.set('format', 'redraft');
    if (scoring) params.set('scoring', scoring); // ppr | half | std
    if (superflex) params.set('sf', 'true');
  }
  const qs = params.toString();
  return qs ? `${API}?${qs}` : API;
}

/**
 * Fetch current values. Returns the API's `players` array
 * (players + draft picks for dynasty; players only for redraft).
 * Results are cached in-memory for 1 hour per option set.
 */
export async function getValues(options = {}) {
  const url = buildUrl(options);
  const hit = cache.get(url);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.players;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Dynasty Dealer API: HTTP ${res.status}`);
  const { players } = await res.json();
  cache.set(url, { players, at: Date.now() });
  return players;
}

/**
 * Look up a single player/pick by name (exact match first, then substring).
 * Returns the full row or null.
 */
export async function getPlayer(name, options = {}) {
  const players = await getValues(options);
  const q = String(name).trim().toLowerCase();
  return (
    players.find(p => p.name.toLowerCase() === q) ||
    players.find(p => p.name.toLowerCase().includes(q)) ||
    null
  );
}

export default { getValues, getPlayer };
