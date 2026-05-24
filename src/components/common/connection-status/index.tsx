import styles from './connection-status.module.scss';
import type { ConnectionStatus } from '../../../types/websocket.types';

interface ConnectionStatusProps {
  status: ConnectionStatus;
}

const LABELS: Record<ConnectionStatus, string> = {
  connecting: 'WS Connecting...',
  connected: 'WS Connected',
  disconnected: 'WS Disconnected',
  reconnecting: 'WS Reconnecting...',
};

export default function ConnectionStatusIndicator({ status }: ConnectionStatusProps) {
  return (
    <div className={`${styles['conn-status']} ${styles[`conn-status--${status}`]}`}>
      <span className={styles['conn-status__dot']} />
      <span className={styles['conn-status__label']}>{LABELS[status]}</span>
    </div>
  );
}
