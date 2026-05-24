import { useLocation, useNavigate } from 'react-router-dom';
import DeltaLogo from '../delta-logo';
import ConnectionStatusIndicator from '../connection-status';
import ThemeToggle from '../theme-toggle';
import SpeedControl from '../speed-control';
import Icon from '../icon';
import { useWebSocket } from '../../../utils/use-websocket';
import styles from './app-header.module.scss';

export default function AppHeader() {
  const { status } = useWebSocket();
  const location = useLocation();
  const navigate = useNavigate();

  const isDetail = location.pathname.startsWith('/markets/') && location.pathname.length > '/markets/'.length;

  return (
    <header className={styles['app-header']}>
      <div className={styles['app-header__left']}>
        {isDetail && (
          <button
            className={styles['app-header__back']}
            onClick={() => navigate('/markets')}
            aria-label="Back to markets"
          >
            <Icon iconName="chevron-left" size={20} />
          </button>
        )}
        <DeltaLogo className={styles['app-header__logo']} />
      </div>
      <div className={styles['app-header__right']}>
        <SpeedControl />
        <ConnectionStatusIndicator status={status} />
        <ThemeToggle />
      </div>
    </header>
  );
}
