import type { PriceLevel } from '../types/market.types';

export function applyOrderbookDelta(
  current: PriceLevel[],
  delta: Array<[number, number]>
): PriceLevel[] {
  const map = new Map<number, number>(current.map((l) => [l.price, l.qty]));
  for (const [price, qty] of delta) {
    if (qty === 0) {
      map.delete(price);
    } else {
      map.set(price, qty);
    }
  }
  return Array.from(map.entries()).map(([price, qty]) => ({
    price,
    qty,
    total: 0,
    depthPct: 0,
  }));
}

export function sortBids(levels: PriceLevel[]): PriceLevel[] {
  return [...levels].sort((a, b) => b.price - a.price);
}

export function sortAsks(levels: PriceLevel[]): PriceLevel[] {
  return [...levels].sort((a, b) => a.price - b.price);
}

export function computeDepth(levels: PriceLevel[]): PriceLevel[] {
  let cumulative = 0;
  const withTotal = levels.map((l) => {
    cumulative += l.qty;
    return { ...l, total: cumulative };
  });
  const maxTotal = cumulative || 1;
  return withTotal.map((l) => ({ ...l, depthPct: (l.total / maxTotal) * 100 }));
}

export function sliceTop(levels: PriceLevel[], n = 10): PriceLevel[] {
  const sliced = levels.slice(0, n);
  while (sliced.length < n) {
    sliced.push({ price: 0, qty: 0, total: 0, depthPct: 0 });
  }
  return sliced;
}

export function computeSpread(bids: PriceLevel[], asks: PriceLevel[]): { spread: number; spreadPct: number } {
  const bestBid = bids[0]?.price ?? 0;
  const bestAsk = asks[0]?.price ?? 0;
  if (!bestBid || !bestAsk) return { spread: 0, spreadPct: 0 };
  const spread = bestAsk - bestBid;
  const spreadPct = (spread / bestAsk) * 100;
  return { spread, spreadPct };
}
