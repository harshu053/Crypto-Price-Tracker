import OrderbookSide from './orderbook-side';
import { formatPrice } from '../../../utils/display-utils';
import type { OrderbookState } from '../../../types/market.types';
import styles from './orderbook.module.scss';

interface OrderbookProps {
  state: OrderbookState;
}

export default function Orderbook({ state }: OrderbookProps) {
  const { bids, asks, loading, spread, spreadPct } = state;

  return (
    <div className={styles['orderbook']}>
      <div className={styles['orderbook__header']}>
        <h3 className={styles['orderbook__title']}>Order Book</h3>
      </div>

      {/* Asks (sell orders) — displayed in reverse so highest ask is at top */}
      <div className={styles['orderbook__asks']}>
        <OrderbookSide levels={[...asks].reverse()} side="ask" />
      </div>

      {/* Spread indicator */}
      <div className={styles['orderbook__spread']} style={{ flexShrink: 0 }}>
        {loading ? (
          <span className={styles['orderbook__spread-label']}>Loading...</span>
        ) : (
          <>
            <span className={styles['orderbook__spread-label']}>Spread</span>
            <span className={styles['orderbook__spread-value']}>{formatPrice(spread)}</span>
            <span className={styles['orderbook__spread-pct']}>({spreadPct.toFixed(3)}%)</span>
          </>
        )}
      </div>

      {/* Bids (buy orders) */}
      <div className={styles['orderbook__bids']}>
        <OrderbookSide levels={bids} side="bid" />
      </div>
    </div>
  );
}
