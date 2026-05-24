import { useState, useEffect } from 'react';
import CryptoWebSocketClient from '../services/websocket.service';
import type { ConnectionStatus } from '../types/websocket.types';

export function useWebSocket(): { status: ConnectionStatus } {
  const [status, setStatus] = useState<ConnectionStatus>('connecting');

  useEffect(() => {
    const client = CryptoWebSocketClient.getInstance();
    const unsub = client.onStatusChange(setStatus);
    client.connect();
    return () => {
      unsub();
    };
  }, []);

  return { status };
}
