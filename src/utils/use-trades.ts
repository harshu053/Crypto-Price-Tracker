import { useState, useEffect } from 'react';
import CryptoWebSocketClient from '../services/websocket.service';
import type { Trade } from '../types/market.types';

const MAX_TRADES = 30;

export function useTrades(symbol: string): { trades: Trade[]; loading: boolean } {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!symbol) return;
    setTrades([]);
    setLoading(true);

    const client = CryptoWebSocketClient.getInstance();
    const unsub = client.subscribe<Record<string, unknown>>('all_trades', symbol, (msg) => {
      setLoading(false);

      const price = parseFloat(String(msg['price'] ?? 0));
      const size = parseFloat(String(msg['size'] ?? msg['qty'] ?? msg['quantity'] ?? 0));
      // Server sends buyer_role: "taker" (aggressive buyer = BUY) or "maker" (passive buyer = SELL)
      const buyerRole = String(msg['buyer_role'] ?? '').toLowerCase();
      const rawSide = String(msg['side'] ?? '').toLowerCase();
      const side: 'buy' | 'sell' =
        rawSide === 'buy' ? 'buy' :
        rawSide === 'sell' ? 'sell' :
        buyerRole === 'taker' ? 'buy' : 'sell';
      const timestamp = Number(msg['timestamp'] ?? msg['created_at'] ?? Date.now());
      const tradeId = String(msg['trade_id'] ?? msg['id'] ?? `${symbol}-${timestamp}-${Math.random()}`);

      const newTrade: Trade = {
        tradeId,
        symbol,
        price,
        size,
        side,
        timestamp,
        isNew: true,
      };

      setTrades((prev) => {
        const updated = [newTrade, ...prev.map((t) => ({ ...t, isNew: false }))];
        return updated.slice(0, MAX_TRADES);
      });
    });

    return () => unsub();
  }, [symbol]);

  return { trades, loading };
}
