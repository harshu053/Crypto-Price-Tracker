export type ConnectionStatus = 'connecting' | 'connected' | 'disconnected' | 'reconnecting';

export type ChannelType = 'v2/ticker' | 'l2_orderbook' | 'all_trades' | 'candlestick_1m';

export interface WSSubscribePayload {
  type: 'subscribe' | 'unsubscribe';
  payload: {
    channels: Array<{
      name: ChannelType;
      symbols: string[];
    }>;
  };
}

export interface WSMessageEnvelope {
  type: string;
  symbol?: string;
  [key: string]: unknown;
}
