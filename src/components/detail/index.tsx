import { useNavigate } from 'react-router-dom';
import PriceChart from './price-chart';
import Orderbook from './orderbook';
import RecentTrades from './recent-trades';
import FavoriteButton from '../common/favorite-button';
import ChangeBadge from '../common/change-badge';
import { useTicker } from '../../utils/use-ticker';
import { useOrderbook } from '../../utils/use-orderbook';
import { useTrades } from '../../utils/use-trades';
import { useFavorites } from '../../utils/use-favorites';
import { formatPrice, formatVolume, formatFundingRate } from '../../utils/display-utils';
import { ALL_SYMBOLS } from '../../constants/symbols.constants';
import styles from './detail.module.scss';

interface DetailProps {
  symbol: string;
}

export default function Detail({ symbol }: DetailProps) {
  const navigate = useNavigate();
  const tickers = useTicker([symbol]);
  const orderbookState = useOrderbook(symbol);
  const { trades, loading: tradesLoading } = useTrades(symbol);
  const { isFavorite, toggle } = useFavorites();

  const ticker = tickers[symbol];
  const pct = ticker?.priceChangePercent24h ?? 0;
  const fundingRate = ticker?.fundingRate ?? 0;

  const handleFavToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    toggle(symbol);
  };

  return (
    <div className={styles['detail']}>
      <div className={styles['detail__header']}>
        <div className={styles['detail__header-left']}>
          <FavoriteButton isFavorite={isFavorite(symbol)} onToggle={handleFavToggle} size={20} />
          <select
            className={styles['detail__symbol-select']}
            value={symbol}
            onChange={(e) => navigate(`/markets/${e.target.value}`)}
          >
            {ALL_SYMBOLS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <span className={styles['detail__price']}>{formatPrice(ticker?.lastPrice)}</span>
          <ChangeBadge value={pct} />
        </div>

        <div className={styles['detail__header-right']}>
          <div className={styles['detail__stat']}>
            <span className={styles['detail__stat-label']}>Mark Price</span>
            <span className={styles['detail__stat-value']}>{formatPrice(ticker?.markPrice)}</span>
          </div>
          <div className={styles['detail__stat']}>
            <span className={styles['detail__stat-label']}>24H High</span>
            <span className={`${styles['detail__stat-value']} ${styles['detail__stat-value--positive']}`}>
              {formatPrice(ticker?.high24h)}
            </span>
          </div>
          <div className={styles['detail__stat']}>
            <span className={styles['detail__stat-label']}>24H Low</span>
            <span className={`${styles['detail__stat-value']} ${styles['detail__stat-value--negative']}`}>
              {formatPrice(ticker?.low24h)}
            </span>
          </div>
          <div className={styles['detail__stat']}>
            <span className={styles['detail__stat-label']}>24H Volume</span>
            <span className={styles['detail__stat-value']}>{formatVolume(ticker?.volume24h)}</span>
          </div>
          <div className={styles['detail__stat']}>
            <span className={styles['detail__stat-label']}>Funding</span>
            <span
              className={[
                styles['detail__stat-value'],
                fundingRate > 0 ? styles['detail__stat-value--positive'] : '',
                fundingRate < 0 ? styles['detail__stat-value--negative'] : '',
              ].filter(Boolean).join(' ')}
            >
              {formatFundingRate(ticker?.fundingRate)}
            </span>
          </div>
        </div>
      </div>

      <div className={styles['detail__body']}>
        <div className={styles['detail__chart']}>
          <PriceChart symbol={symbol} />
        </div>
        <div className={styles['detail__orderbook']}>
          <Orderbook state={orderbookState} />
        </div>
        <div className={styles['detail__trades']}>
          <RecentTrades trades={trades} loading={tradesLoading} />
        </div>
      </div>
    </div>
  );
}
