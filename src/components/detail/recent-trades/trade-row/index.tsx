import { memo } from 'react';
import { formatPrice, formatTime } from '../../../../utils/display-utils';
import type { Trade } from '../../../../types/market.types';
import styles from './trade-row.module.scss';

interface TradeRowProps {
  trade: Trade;
}

function TradeRow({ trade }: TradeRowProps) {
  return (
    <div
      className={[
        styles['trade-row'],
        styles[`trade-row--${trade.side}`],
        trade.isNew ? styles[`trade-row--flash-${trade.side}`] : '',
      ].filter(Boolean).join(' ')}
    >
      <span className={styles['trade-row__price']}>{formatPrice(trade.price)}</span>
      <span className={styles['trade-row__size']}>{trade.size.toFixed(4)}</span>
      <span className={styles['trade-row__side']}>{trade.side.toUpperCase()}</span>
      <span className={styles['trade-row__time']}>{formatTime(trade.timestamp)}</span>
    </div>
  );
}

export default memo(TradeRow, (prev, next) =>
  prev.trade.tradeId === next.trade.tradeId && prev.trade.isNew === next.trade.isNew
);
