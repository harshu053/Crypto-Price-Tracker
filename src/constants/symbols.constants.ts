import type { CryptoSymbol } from '../types/market.types';

export const CRYPTO_SYMBOLS: CryptoSymbol[] = [
  { symbol: 'BTCUSD',  name: 'Bitcoin',  description: 'Bitcoin Perpetual',        leverage: '200x' },
  { symbol: 'ETHUSD',  name: 'Ethereum', description: 'Ethereum Perpetual',       leverage: '200x' },
  { symbol: 'SOLUSD',  name: 'Solana',   description: 'Solana Perpetual',         leverage: '100x' },
  { symbol: 'XRPUSD',  name: 'XRP',      description: 'XRP Perpetual',            leverage: '100x' },
  { symbol: 'DOGEUSD', name: 'Dogecoin', description: 'Dogecoin Perpetual',       leverage: '50x'  },
  { symbol: 'PAXGUSD', name: 'PAX Gold', description: 'PAX Gold Token Perpetual', leverage: '50x'  },
];

export const SYMBOL_MAP: Record<string, string> = Object.fromEntries(
  CRYPTO_SYMBOLS.map(({ symbol, name }) => [symbol, name])
);

export const SYMBOL_META: Record<string, CryptoSymbol> = Object.fromEntries(
  CRYPTO_SYMBOLS.map((s) => [s.symbol, s])
);

export const ALL_SYMBOLS = CRYPTO_SYMBOLS.map((s) => s.symbol);
