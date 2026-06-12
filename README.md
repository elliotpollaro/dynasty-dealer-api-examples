# Dynasty Dealer — Free Values API Examples

Working examples for the [Dynasty Dealer](https://www.dynastydealer.com) public values API: dynasty fantasy football player and draft pick values computed from **672,000+ real Sleeper trades**.

- **No API key. No signup.** One GET request: `https://www.dynastydealer.com/api/player-values`
- HTTPS + CORS enabled (`Access-Control-Allow-Origin: *`) — call it from a browser, bot, script, or spreadsheet
- Full docs: [Developer Integration Guide](https://www.dynastydealer.com/blog/dynasty-trade-calculator-api-developer-integration-2025)

## Quick start

Prefer a package? The official zero-dep client is on npm — [`dynasty-dealer-values`](https://www.npmjs.com/package/dynasty-dealer-values) ([source](package/)):

```bash
npm install dynasty-dealer-values
```

```bash
curl https://www.dynastydealer.com/api/player-values
```

Returns the top 1,000 assets (players + draft picks) sorted by current value:

```json
{
  "source": "tidb",
  "players": [
    {
      "sleeper_id": "4984",
      "name": "Josh Allen",
      "position": "QB",
      "team": "BUF",
      "base_value": 10000,
      "current_value": 9927,
      "votes": 302,
      "updated_at": "2026-06-11T21:03:26.000Z",
      "age": 30
    }
  ],
  "total": 1000
}
```

## Query parameters (all optional)

| Param | Values | What it does |
| --- | --- | --- |
| `position` | `QB` `RB` `WR` `TE` | Filter to one position |
| `perSlot` | `true` | Include per-slot rookie pick rows (the 1.03 specifically, not just "2027 1st") |
| `format` | `redraft` | Switch to the single-season value model (players only, includes projections) |
| `scoring` | `ppr` `half` `std` | Redraft mode: scoring format |
| `sf` | `true` | Redraft mode: superflex values |

## Examples in this repo

- [`examples/discord-value-lookup.js`](examples/discord-value-lookup.js) — player value lookup for a Discord bot (Node 18+, no dependencies)
- [`examples/values_to_pandas.py`](examples/values_to_pandas.py) — load all values into a pandas DataFrame
- [`examples/google-sheets.gs`](examples/google-sheets.gs) — live values in Google Sheets via Apps Script

## License / attribution

The API is free for any use — personal, commercial, or content — on one condition: **display a visible link to [dynastydealer.com](https://www.dynastydealer.com)** (e.g. "Values by Dynasty Dealer") wherever the values appear.

Fair use: responses are edge-cached for 60s and values change at most a few times per day — cache on your side; a daily fetch covers almost every use case.
