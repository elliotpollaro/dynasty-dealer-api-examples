# dynasty-dealer-values

Tiny zero-dependency client for the **free [Dynasty Dealer](https://www.dynastydealer.com) values API** — dynasty fantasy football player and draft pick values computed from **672,000+ real Sleeper trades**, not crowd votes. No API key, no signup.

```bash
npm install dynasty-dealer-values
```

```js
import { getValues, getPlayer } from 'dynasty-dealer-values';

const allen = await getPlayer('Josh Allen');
console.log(`${allen.name}: ${allen.current_value}`);

// Position filter
const wrs = await getValues({ position: 'WR' });

// Per-slot rookie picks (the 1.03 specifically, not just "2027 1st")
const withSlots = await getValues({ perSlot: true });

// Redraft (single-season) model
const redraft = await getValues({ format: 'redraft', scoring: 'half', superflex: true });
```

Node 18+ or any modern browser (CORS is enabled server-side). Responses are cached in-memory for an hour — values change at most a few times per day.

## Data license

The values are free for any use — personal, commercial, or content — on one condition: **display a visible link to [dynastydealer.com](https://www.dynastydealer.com)** (e.g. "Values by Dynasty Dealer") wherever they appear. This package's code is MIT.

## Links

- [API documentation](https://www.dynastydealer.com/blog/dynasty-trade-calculator-api-developer-integration-2025)
- [More examples](https://github.com/elliotpollaro/dynasty-dealer-api-examples) (Discord bot, pandas, Google Sheets)
- [Dynasty Trade Calculator](https://www.dynastydealer.com/trade-calculator) · [Draft Grader](https://www.dynastydealer.com/draft-grader) · [Market Terminal](https://www.dynastydealer.com/dynasty-trade-value-chart)
