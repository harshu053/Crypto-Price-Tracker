# Crypto Price Tracker — Delta Exchange Assignment

A real-time cryptocurrency price tracker built with React 18 + TypeScript, consuming a locally-running mock WebSocket server.

---

## Setup Instructions

### Prerequisites
- **Node.js** 18+ and **npm**
- **Bun** (for the mock server) — install from [bun.sh](https://bun.sh)

### 1. Start the mock WebSocket server

```bash
# Clone the mock server (separate repo)
git clone https://github.com/saxenanickk/socket-custom-load
cd socket-custom-load
bun install
bun start
```

The server runs two services:
- **WebSocket** on `ws://127.0.0.1:8080` — real-time market data
- **HTTP API** on `http://localhost:3000` — runtime configuration

### 2. Start the frontend

```bash
cd crypto-price-tracker
npm install
npm start
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

> **Note:** The app connects to `ws://127.0.0.1:8080`. Start the mock server first or the status indicator will show "WS Connecting…" until it is available — it auto-reconnects with exponential backoff so no page reload is needed.

### Other commands

```bash
npm run build        # Production build
npm run type-check   # TypeScript check (0 errors expected)
npm test             # Vitest unit tests
npm run lint         # ESLint
```

---

## Troubleshooting

### WebSocket stuck on "WS Connecting…"

The mock server's README says to use `ws://localhost:8080`, but this can silently fail depending on your OS:

| OS | What happens with `localhost` |
|---|---|
| **macOS / Linux** | `localhost` always resolves to `127.0.0.1` (IPv4) — works fine |
| **Windows** | `localhost` can resolve to `::1` (IPv6) first; the mock server only binds to IPv4, so the connection is refused |

The frontend intentionally uses `ws://127.0.0.1:8080` (explicit IPv4) in `src/constants/url.constants.ts` to avoid this Windows issue. If you ever switch it to `localhost` and the status stays on "WS Connecting…", revert it to:

```ts
// src/constants/url.constants.ts
export const WS_URL = 'ws://127.0.0.1:8080';
```

On macOS/Linux both `ws://localhost:8080` and `ws://127.0.0.1:8080` work identically.

---

## Approach

### WebSocket singleton with channel multiplexing

All data flows through a single `CryptoWebSocketClient` singleton (`src/services/websocket.service.ts`). Components never touch the WebSocket directly — they call `client.subscribe(channel, symbol, callback)` which returns an unsubscribe function. The service:

- Sends one `subscribe` frame per channel/symbol pair, shared across all consumers
- Routes incoming messages to the right callbacks via a `channel:symbol` key map
- Applies a **per-channel throttle** (300–500ms) before invoking React state setters — primary defence against high-frequency update jank
- Reconnects automatically with exponential backoff (1s → 2s → 4s … capped at 30s)

### Component architecture

```
src/
├── services/          # WS client + speed preset HTTP service
├── utils/             # Custom hooks (use-ticker, use-orderbook, use-trades, use-candles)
├── components/
│   ├── common/        # Shared UI (AppHeader, Icon, ChangeBadge, SpeedControl …)
│   ├── markets/       # Markets list page (table, search, tabs, carousel)
│   └── detail/        # Symbol detail page (candlestick chart, orderbook, trades)
└── types/             # TypeScript interfaces
```

Pages are thin wrappers — all business logic lives in hooks, all presentation in components.

### Performance under high-frequency updates

The mock server can push data every 1ms in Extreme mode. Several layers prevent this from overwhelming the UI:

| Technique | Where | Effect |
|---|---|---|
| **WS-layer throttle** | `websocket.service.ts` | Caps state updates at 300ms/channel regardless of server speed |
| **Fixed DOM size** | Orderbook (always 10 rows/side) | Zero DOM insertions/removals; only content changes |
| **`React.memo`** | `OrderbookRow`, `TradeRow`, `MarketRow` | Skips re-render when props are unchanged |
| **Bounded buffers** | Trades (30), candles (30), sparkline (80) | No memory growth over time |
| **Candle deduplication** | `use-candles.ts` | Ticks within a 1-minute window update in-place, not append |
| **Functional `setState`** | All hooks | Avoids stale closure bugs at high update rates |

### Bonus: Update frequency control

A **Frequency** dropdown in the header calls `POST http://localhost:3000/intervals` to change the mock server's send rate live across all channels simultaneously:

| Preset | Interval | Use case |
|---|---|---|
| Normal | 10–50ms | Default — calm, readable UI |
| Fast | 2–15ms | Active trading simulation |
| Extreme | 1ms | Stress test — verifies no freezing or memory leak |

---

## What I'd Improve With More Time

### 1. Historical candlestick data
The mock server has no REST endpoint for historical candles, so the chart starts empty and fills over time. With a real API I'd pre-load the last N candles on mount and stream live updates on top — giving an immediately useful chart instead of a 1-minute wait.

### 2. Proper charting library
The candlestick chart is hand-rolled SVG, which works but lacks zoom, pan, crosshair tooltip, and volume bars. I'd replace it with `lightweight-charts` (TradingView's open-source package) which handles all of this efficiently with a canvas renderer.

### 3. Virtual scrolling for trades and orderbook
At Extreme frequency the trades list flashes 30 rows constantly. A virtual list (e.g. `react-window`) would render only the visible rows, eliminating off-screen render cost entirely.

### 4. WebSocket message batching
Instead of processing each WS message individually I'd buffer messages in a 16ms window and apply them all in one `setState` call per animation frame — reducing React render cycles at extreme frequencies.

### 5. Broader test coverage
Currently only `use-orderbook` has unit tests. I'd add tests for `use-trades` (buffer cap, prepend logic), `use-candles` (dedup by timestamp), `orderbook-utils` (delta application, sort order), and the WS service reconnect/backoff logic.

### 6. Price tick flash animation
The design system already defines `@keyframes priceUp` / `priceDown`. I'd wire them up to the live price in the detail header so the number briefly flashes green/red on each tick — a standard trading UI affordance.

### 7. Persist frequency preference
The selected Frequency preset resets on page reload. Persisting it to `localStorage` and re-applying it on mount (with a POST on connect) would give a consistent experience across sessions.
