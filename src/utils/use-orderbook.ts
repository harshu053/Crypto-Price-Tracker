import { useState, useEffect } from 'react';
import CryptoWebSocketClient from '../services/websocket.service';
import {
  applyOrderbookDelta,
  sortBids,
  sortAsks,
  computeDepth,
  sliceTop,
  computeSpread,
} from './orderbook-utils';
import type { OrderbookState, PriceLevel } from '../types/market.types';

const LEVELS = 10;

const EMPTY_STATE: OrderbookState = {
  bids: Array(LEVELS).fill({ price: 0, qty: 0, total: 0, depthPct: 0 }),
  asks: Array(LEVELS).fill({ price: 0, qty: 0, total: 0, depthPct: 0 }),
  loading: true,
  spread: 0,
  spreadPct: 0,
};

export function useOrderbook(symbol: string): OrderbookState {
  const [state, setState] = useState<OrderbookState>(EMPTY_STATE);

  useEffect(() => {
    if (!symbol) return;
    setState(EMPTY_STATE);

    const client = CryptoWebSocketClient.getInstance();
    let bidsRaw: PriceLevel[] = [];
    let asksRaw: PriceLevel[] = [];

    const unsub = client.subscribe<Record<string, unknown>>('l2_orderbook', symbol, (msg) => {
      const type = msg['type'] as string;
      // Server sends [string, string] pairs — parse to numbers
      const parseLevel = (raw: unknown): [number, number] => {
        const pair = raw as [unknown, unknown];
        return [parseFloat(String(pair[0])), parseFloat(String(pair[1]))];
      };
      const rawBuy = ((msg['buy'] ?? msg['bids'] ?? []) as unknown[]).map(parseLevel);
      const rawSell = ((msg['sell'] ?? msg['asks'] ?? []) as unknown[]).map(parseLevel);

      // Server always sends full snapshot (type: "l2_orderbook") — no incremental deltas
      if (type === 'snapshot' || type === 'l2_orderbook') {
        bidsRaw = rawBuy.map(([price, qty]) => ({ price, qty, total: 0, depthPct: 0 }));
        asksRaw = rawSell.map(([price, qty]) => ({ price, qty, total: 0, depthPct: 0 }));
      } else {
        bidsRaw = applyOrderbookDelta(bidsRaw, rawBuy);
        asksRaw = applyOrderbookDelta(asksRaw, rawSell);
      }

      const sortedBids = computeDepth(sliceTop(sortBids(bidsRaw), LEVELS));
      const sortedAsks = computeDepth(sliceTop(sortAsks(asksRaw), LEVELS));
      const { spread, spreadPct } = computeSpread(sortedBids, sortedAsks);

      setState({ bids: sortedBids, asks: sortedAsks, loading: false, spread, spreadPct });
    });

    return () => unsub();
  }, [symbol]);

  return state;
}
