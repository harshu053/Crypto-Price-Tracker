import { useState, useEffect, useRef } from 'react';
import CryptoWebSocketClient from '../services/websocket.service';
import type { TickerMessage } from '../types/market.types';

export function useTicker(symbols: string[]): Record<string, TickerMessage> {
  const [tickers, setTickers] = useState<Record<string, TickerMessage>>({});
  const symbolsKey = symbols.join(',');
  const symbolsRef = useRef(symbols);
  symbolsRef.current = symbols;

  useEffect(() => {
    if (!symbolsKey) return;
    const client = CryptoWebSocketClient.getInstance();
    const unsubs = symbolsRef.current.map((symbol) =>
      client.subscribe<Record<string, unknown>>('v2/ticker', symbol, (msg) => {
        const ticker = normalizeTickerMessage(msg);
        if (ticker) {
          setTickers((prev) => ({ ...prev, [symbol]: ticker }));
        }
      })
    );
    return () => unsubs.forEach((fn) => fn());
  }, [symbolsKey]);

  return tickers;
}

function normalizeTickerMessage(msg: Record<string, unknown>): TickerMessage | null {
  const symbol = msg['symbol'] as string | undefined;
  if (!symbol) return null;

  const get = (keys: string[]): number => {
    for (const k of keys) {
      const v = msg[k];
      if (typeof v === 'number') return v;
      if (typeof v === 'string') {
        const n = parseFloat(v);
        if (!isNaN(n)) return n;
      }
    }
    return 0;
  };

  const lastPrice = get(['close', 'last_price', 'lastPrice', 'price', 'mark_price']);
  const markPrice = get(['mark_price', 'markPrice', 'close', 'last_price']);
  const high24h = get(['high', 'high24h', 'high_24h']);
  const low24h = get(['low', 'low24h', 'low_24h']);
  const volume24h = get(['volume', 'volume24h', 'turnover_usd', 'turnover']);
  const fundingRate = get(['funding_rate', 'fundingRate']);
  const openPrice = get(['open', 'open_price', 'openPrice']);
  const priceChange24h = lastPrice - openPrice;
  const priceChangePercent24h = openPrice > 0 ? (priceChange24h / openPrice) * 100 : 0;

  return {
    symbol,
    lastPrice,
    markPrice,
    high24h,
    low24h,
    volume24h,
    fundingRate,
    priceChange24h,
    priceChangePercent24h,
  };
}
