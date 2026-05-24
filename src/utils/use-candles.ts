import { useState, useEffect } from 'react';
import CryptoWebSocketClient from '../services/websocket.service';
import type { Candle } from '../types/market.types';

const MAX_CANDLES = 30;

export function useCandles(symbol: string): Candle[] {
  const [candles, setCandles] = useState<Candle[]>([]);

  useEffect(() => {
    if (!symbol) return;
    setCandles([]);

    const client = CryptoWebSocketClient.getInstance();
    const unsub = client.subscribe<Record<string, unknown>>('candlestick_1m', symbol, (msg) => {
      const candle: Candle = {
        timestamp: Number(msg['candle_start_time'] ?? 0),
        open: parseFloat(String(msg['open'] ?? 0)),
        high: parseFloat(String(msg['high'] ?? 0)),
        low: parseFloat(String(msg['low'] ?? 0)),
        close: parseFloat(String(msg['close'] ?? 0)),
        volume: Number(msg['volume'] ?? 0),
      };

      setCandles((prev) => {
        const idx = prev.findIndex((c) => c.timestamp === candle.timestamp);
        if (idx !== -1) {
          // Update current candle in place (same 1m window, price ticking)
          const updated = [...prev];
          updated[idx] = candle;
          return updated;
        }
        // New candle window — append and cap
        return [...prev, candle].slice(-MAX_CANDLES);
      });
    });

    return () => unsub();
  }, [symbol]);

  return candles;
}
