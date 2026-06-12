// Player value lookup for a Discord bot — Node 18+, no dependencies, no API key.
// Usage idea: !value Josh Allen

const API = 'https://www.dynastydealer.com/api/player-values';

let cache = { players: null, fetchedAt: 0 };
const CACHE_MS = 60 * 60 * 1000; // re-fetch hourly; values change at most a few times a day

async function getPlayers() {
  if (cache.players && Date.now() - cache.fetchedAt < CACHE_MS) return cache.players;
  const res = await fetch(API);
  const { players } = await res.json();
  cache = { players, fetchedAt: Date.now() };
  return players;
}

async function lookup(name) {
  const players = await getPlayers();
  const q = name.trim().toLowerCase();
  const p =
    players.find(pl => pl.name.toLowerCase() === q) ||
    players.find(pl => pl.name.toLowerCase().includes(q));
  if (!p) return `No player matching "${name}" in the top 1000.`;
  return `${p.name} (${p.position}, ${p.team ?? 'FA'}): ${p.current_value} — values by dynastydealer.com`;
}

// In your bot's message handler:
// if (msg.content.startsWith('!value ')) {
//   msg.reply(await lookup(msg.content.slice(7)));
// }

// Standalone test:
lookup(process.argv.slice(2).join(' ') || 'Josh Allen').then(console.log);
