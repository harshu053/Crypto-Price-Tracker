import { formatPrice } from '../../../../utils/display-utils';
import type { TickerMessage } from '../../../../types/market.types';
import styles from './top-coins-slide.module.scss';

const TOP_SYMBOLS = ['BTCUSD', 'ETHUSD', 'SOLUSD', 'XRPUSD'];

interface TopCoinsSlideProps {
  tickers: Record<string, TickerMessage>;
}

export default function TopCoinsSlide({ tickers }: TopCoinsSlideProps) {
  return (
    <div className={styles['top-coins']}>
      <h3 className={styles['top-coins__title']}>Top Coins</h3>
      <ul className={styles['top-coins__list']}>
        {TOP_SYMBOLS.map((symbol) => {
          const ticker = tickers[symbol];
          const pct = ticker?.priceChangePercent24h ?? 0;
          const isPositive = pct >= 0;
          return (
            <li key={symbol} className={styles['top-coins__row']}>
              <span className={styles['top-coins__symbol']}>{symbol}</span>
              <span className={styles['top-coins__price']}>
                ${ticker ? formatPrice(ticker.lastPrice) : '—'}
              </span>
              <span className={`${styles['top-coins__change']} ${isPositive ? styles['top-coins__change--pos'] : styles['top-coins__change--neg']}`}>
                {ticker ? `${pct > 0 ? '+' : ''}${pct.toFixed(2)}%` : '—'}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
