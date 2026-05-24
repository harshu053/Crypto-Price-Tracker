import TradeRow from './trade-row';
import LoadingSpinner from '../../common/loading-spinner';
import type { Trade } from '../../../types/market.types';
import styles from './recent-trades.module.scss';

interface RecentTradesProps {
  trades: Trade[];
  loading: boolean;
}

export default function RecentTrades({ trades, loading }: RecentTradesProps) {
  return (
    <div className={styles['recent-trades']}>
      <div className={styles['recent-trades__header']}>
        <h3 className={styles['recent-trades__title']}>Recent Trades</h3>
      </div>
      <div className={styles['recent-trades__col-header']}>
        <span>Price</span>
        <span>Size</span>
        <span>Side</span>
        <span>Time</span>
      </div>
      <div className={styles['recent-trades__list']}>
        {loading ? (
          <LoadingSpinner size="sm" text="Waiting for trades..." />
        ) : (
          trades.map((trade) => <TradeRow key={trade.tradeId} trade={trade} />)
        )}
      </div>
    </div>
  );
}
