import { useState, useEffect, useRef } from 'react';
import CryptoWebSocketClient from '../services/websocket.service';

const MAX_POINTS = 80;
const THROTTLE_MS = 500; // one new chart point every 500ms

export function useSparkline(symbol: string): number[] {
  const [points, setPoints] = useState<number[]>([]);
  const lastAppendRef = useRef(0);

  useEffect(() => {
    if (!symbol) return;
    setPoints([]);
    lastAppendRef.current = 0;

    const client = CryptoWebSocketClient.getInstance();
    const unsub = client.subscribe<Record<string, unknown>>('candlestick_1m', symbol, (msg) => {
      const close = parseFloat(String(msg['close'] ?? 0));
      if (!isNaN(close) && close > 0) {
        const now = Date.now();
        if (now - lastAppendRef.current < THROTTLE_MS) return;
        lastAppendRef.current = now;
        setPoints((prev) => [...prev, close].slice(-MAX_POINTS));
      }
    });

    return () => unsub();
  }, [symbol]);

  return points;
}
