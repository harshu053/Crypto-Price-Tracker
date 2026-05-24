import { memo } from 'react';
import OrderbookRow from '../orderbook-row';
import type { PriceLevel } from '../../../../types/market.types';
import styles from './orderbook-side.module.scss';

interface OrderbookSideProps {
  levels: PriceLevel[];
  side: 'bid' | 'ask';
}

function OrderbookSide({ levels, side }: OrderbookSideProps) {
  return (
    <div className={styles['ob-side']}>
      <div className={styles['ob-side__header']}>
        <span>Price</span>
        <span>Size</span>
        <span>Total</span>
      </div>
      <div className={styles['ob-side__rows']}>
        {levels.map((level, i) => (
          <OrderbookRow key={level.price > 0 ? level.price : `empty-${i}`} level={level} side={side} />
        ))}
      </div>
    </div>
  );
}

export default memo(OrderbookSide);
