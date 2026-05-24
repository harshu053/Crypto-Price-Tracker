export interface TickerMessage {
  symbol: string;
  lastPrice: number;
  markPrice: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  fundingRate: number;
  priceChange24h: number;
  priceChangePercent24h: number;
}

export interface PriceLevel {
  price: number;
  qty: number;
  total: number;
  depthPct: number;
}

export interface OrderbookState {
  bids: PriceLevel[];
  asks: PriceLevel[];
  loading: boolean;
  spread: number;
  spreadPct: number;
}

export interface OrderbookMessage {
  type: 'snapshot' | 'update';
  symbol: string;
  buy: Array<[number, number]>;
  sell: Array<[number, number]>;
}

export interface TradeMessage {
  tradeId: string;
  symbol: string;
  price: number;
  size: number;
  side: 'buy' | 'sell';
  timestamp: number;
}

export interface Trade extends TradeMessage {
  isNew: boolean;
}

export interface CryptoSymbol {
  symbol: string;
  name: string;
  description: string;
  leverage: string;
}

export interface Candle {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type SortKey = 'symbol' | 'lastPrice' | 'priceChangePercent24h' | 'volume24h' | 'fundingRate';
export type SortDir = 'asc' | 'desc';
