import ChangeBadge from '../../common/change-badge';
import { formatPrice } from '../../../utils/display-utils';
import type { TickerMessage } from '../../../types/market.types';
import { SYMBOL_MAP } from '../../../constants/symbols.constants';
import styles from './ticker-hero.module.scss';

interface TickerHeroProps {
  symbol: string;
  ticker: TickerMessage | undefined;
}

export default function TickerHero({ symbol, ticker }: TickerHeroProps) {
  const pct = ticker?.priceChangePercent24h ?? 0;
  const isUp = pct > 0;
  const isDown = pct < 0;

  return (
    <div className={styles['ticker-hero']}>
      <div className={styles['ticker-hero__symbol']}>
        <span className={styles['ticker-hero__symbol-code']}>{symbol}</span>
        <span className={styles['ticker-hero__symbol-name']}>{SYMBOL_MAP[symbol] ?? ''} Perpetual</span>
      </div>
      <div className={styles['ticker-hero__price-row']}>
        <span
          className={[
            styles['ticker-hero__price'],
            isUp ? styles['ticker-hero__price--up'] : '',
            isDown ? styles['ticker-hero__price--down'] : '',
          ].filter(Boolean).join(' ')}
        >
          {ticker ? formatPrice(ticker.lastPrice) : '—'}
        </span>
        <ChangeBadge value={pct} showIcon />
      </div>
    </div>
  );
}
