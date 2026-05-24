import { WS_URL } from '../constants/url.constants';
import type { ConnectionStatus, ChannelType } from '../types/websocket.types';

type Callback<T = unknown> = (data: T) => void;
type StatusListener = (status: ConnectionStatus) => void;
type UnsubscribeFn = () => void;

const BACKOFF_MS = [1000, 2000, 4000, 8000, 16000, 30000];

class CryptoWebSocketClient {
  private static instance: CryptoWebSocketClient;

  private ws: WebSocket | null = null;
  private subscribers = new Map<string, Set<Callback>>();
  private statusListeners = new Set<StatusListener>();
  private lastCallbackTime = new Map<string, number>();
  private status: ConnectionStatus = 'disconnected';

  // How often (ms) each channel forwards updates to subscribers.
  // Increase to slow down all UI updates; 0 = no throttle.
  private static readonly THROTTLE_MS: Record<ChannelType, number> = {
    'v2/ticker':      300,
    'l2_orderbook':   300,
    'all_trades':     300,
    'candlestick_1m': 500,
  };
  private reconnectAttempt = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private intentionalClose = false;

  static getInstance(): CryptoWebSocketClient {
    if (!CryptoWebSocketClient.instance) {
      CryptoWebSocketClient.instance = new CryptoWebSocketClient();
    }
    return CryptoWebSocketClient.instance;
  }

  connect(): void {
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }
    this.intentionalClose = false;
    this.setStatus('connecting');

    try {
      this.ws = new WebSocket(WS_URL);
    } catch {
      this.scheduleReconnect();
      return;
    }

    this.ws.onopen = () => {
      this.reconnectAttempt = 0;
      this.setStatus('connected');
      this.resubscribeAll();
    };

    this.ws.onmessage = (event: MessageEvent) => {
      this.handleMessage(event.data as string);
    };

    this.ws.onclose = () => {
      if (!this.intentionalClose) {
        this.scheduleReconnect();
      } else {
        this.setStatus('disconnected');
      }
    };

    this.ws.onerror = (err) => {
      console.error('[WS] Connection error:', err);
      // onclose fires after onerror — reconnect is handled there
    };
  }

  disconnect(): void {
    this.intentionalClose = true;
    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.ws?.close();
    this.ws = null;
    this.setStatus('disconnected');
  }

  subscribe<T>(channel: ChannelType, symbol: string, callback: Callback<T>): UnsubscribeFn {
    const key = `${channel}:${symbol}`;
    if (!this.subscribers.has(key)) {
      this.subscribers.set(key, new Set());
      this.sendSubscribe(channel, symbol);
    }
    this.subscribers.get(key)!.add(callback as Callback);

    return () => {
      const set = this.subscribers.get(key);
      if (!set) return;
      set.delete(callback as Callback);
      if (set.size === 0) {
        this.subscribers.delete(key);
        this.sendUnsubscribe(channel, symbol);
      }
    };
  }

  onStatusChange(listener: StatusListener): UnsubscribeFn {
    this.statusListeners.add(listener);
    listener(this.status);
    return () => this.statusListeners.delete(listener);
  }

  getStatus(): ConnectionStatus {
    return this.status;
  }

  private handleMessage(raw: string): void {
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return;
    }

    if (!parsed || typeof parsed !== 'object') return;
    const msg = parsed as Record<string, unknown>;
    const type = msg['type'] as string | undefined;
    const symbol = msg['symbol'] as string | undefined;

    console.log('[WS]', type, symbol, msg);

    if (!type || !symbol) return;

    // Map server message types to channel keys
    const channelMap: Record<string, ChannelType> = {
      ticker: 'v2/ticker',
      v2_ticker: 'v2/ticker',
      'v2/ticker': 'v2/ticker',
      l2_orderbook: 'l2_orderbook',
      orderbook: 'l2_orderbook',
      recent_trade: 'all_trades',
      all_trades: 'all_trades',
      trade: 'all_trades',
      candlestick: 'candlestick_1m',
      candlestick_1m: 'candlestick_1m',
      candlestick_5m: 'candlestick_1m',
      candlestick_15m: 'candlestick_1m',
      candlestick_1h: 'candlestick_1m',
    };

    const channel = channelMap[type];
    if (!channel) return;

    const key = `${channel}:${symbol}`;
    const callbacks = this.subscribers.get(key);
    if (!callbacks) return;

    const throttleMs = CryptoWebSocketClient.THROTTLE_MS[channel] ?? 0;
    if (throttleMs > 0) {
      const now = Date.now();
      if (now - (this.lastCallbackTime.get(key) ?? 0) < throttleMs) return;
      this.lastCallbackTime.set(key, now);
    }

    callbacks.forEach((cb) => cb(msg));
  }

  private sendSubscribe(channel: ChannelType, symbol: string): void {
    if (this.ws?.readyState !== WebSocket.OPEN) return;
    this.ws.send(
      JSON.stringify({
        type: 'subscribe',
        payload: { channels: [{ name: channel, symbols: [symbol] }] },
      })
    );
  }

  private sendUnsubscribe(channel: ChannelType, symbol: string): void {
    if (this.ws?.readyState !== WebSocket.OPEN) return;
    this.ws.send(
      JSON.stringify({
        type: 'unsubscribe',
        payload: { channels: [{ name: channel, symbols: [symbol] }] },
      })
    );
  }

  private resubscribeAll(): void {
    this.subscribers.forEach((_, key) => {
      const [channel, symbol] = key.split(':') as [ChannelType, string];
      this.sendSubscribe(channel, symbol);
    });
  }

  private scheduleReconnect(): void {
    this.setStatus('reconnecting');
    const delay = BACKOFF_MS[Math.min(this.reconnectAttempt, BACKOFF_MS.length - 1)];
    this.reconnectAttempt++;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, delay);
  }

  private setStatus(status: ConnectionStatus): void {
    this.status = status;
    this.statusListeners.forEach((l) => l(status));
  }
}

export default CryptoWebSocketClient;
