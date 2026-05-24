import { memo } from 'react';
import { formatPrice } from '../../../../utils/display-utils';
import type { PriceLevel } from '../../../../types/market.types';
import styles from './orderbook-row.module.scss';

interface OrderbookRowProps {
  level: PriceLevel;
  side: 'bid' | 'ask';
}

function OrderbookRow({ level, side }: OrderbookRowProps) {
  const isEmpty = level.price === 0;

  return (
    <div className={`${styles['ob-row']} ${styles[`ob-row--${side}`]}`}>
      {/* Depth bar behind the row */}
      <div
        className={styles['ob-row__depth']}
        style={{ width: `${isEmpty ? 0 : level.depthPct}%` }}
      />
      <span className={`${styles['ob-row__price']} ${isEmpty ? styles['ob-row__price--empty'] : ''}`}>
        {isEmpty ? '—' : formatPrice(level.price)}
      </span>
      <span className={styles['ob-row__qty']}>
        {isEmpty ? '—' : level.qty.toFixed(3)}
      </span>
      <span className={styles['ob-row__total']}>
        {isEmpty ? '—' : level.total.toFixed(3)}
      </span>
    </div>
  );
}

export default memo(OrderbookRow, (prev, next) =>
  prev.level.price === next.level.price &&
  prev.level.qty === next.level.qty &&
  prev.level.depthPct === next.level.depthPct
);
