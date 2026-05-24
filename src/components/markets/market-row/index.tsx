import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import FavoriteButton from '../../common/favorite-button';
import { formatPrice, formatVolume, formatFundingRate } from '../../../utils/display-utils';
import { SYMBOL_META } from '../../../constants/symbols.constants';
import type { TickerMessage } from '../../../types/market.types';
import styles from './market-row.module.scss';

interface MarketRowProps {
  symbol: string;
  ticker: TickerMessage | undefined;
  isFavorite: boolean;
  onToggleFavorite: (symbol: string) => void;
}

function MarketRow({ symbol, ticker, isFavorite, onToggleFavorite }: MarketRowProps) {
  const navigate = useNavigate();
  const meta = SYMBOL_META[symbol];

  const handleRowClick = () => navigate(`/markets/${symbol}`);
  const handleStarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(symbol);
  };

  const pct = ticker?.priceChangePercent24h ?? 0;
  const isPositive = pct > 0;
  const isNegative = pct < 0;
  const fundingRate = ticker?.fundingRate ?? 0;

  return (
    <tr
      className={styles['market-row']}
      onClick={handleRowClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleRowClick()}
    >
      <td className={styles['market-row__star']}>
        <FavoriteButton isFavorite={isFavorite} onToggle={handleStarClick} size={15} />
      </td>

      <td className={styles['market-row__contract']}>
        <span className={styles['market-row__symbol-code']}>{symbol}</span>
      </td>

      <td className={styles['market-row__description']}>
        <span className={styles['market-row__desc-text']}>{meta?.description ?? ''}</span>
        {meta?.leverage && (
          <span className={styles['market-row__leverage']}>{meta.leverage}</span>
        )}
      </td>

      <td className={`${styles['market-row__price']} ${isPositive ? styles['market-row__price--up'] : isNegative ? styles['market-row__price--down'] : ''}`}>
        {ticker ? `$${formatPrice(ticker.lastPrice)}` : '—'}
      </td>

      <td className={`${styles['market-row__change']} ${isPositive ? styles['market-row__change--positive'] : isNegative ? styles['market-row__change--negative'] : ''}`}>
        {ticker ? `${pct > 0 ? '+' : ''}${pct.toFixed(2)}%` : '—'}
      </td>

      <td className={styles['market-row__volume']}>
        {ticker ? `$${formatVolume(ticker.volume24h)}` : '—'}
      </td>

      <td className={styles['market-row__hi-lo']}>
        {ticker ? (
          <div className={styles['market-row__hi-lo-wrap']}>
            <span className={styles['market-row__hi']}>High: {formatPrice(ticker.high24h)}</span>
            <span className={styles['market-row__lo']}>Low: {formatPrice(ticker.low24h)}</span>
          </div>
        ) : '—'}
      </td>

      <td className={`${styles['market-row__funding']} ${fundingRate > 0 ? styles['market-row__funding--positive'] : fundingRate < 0 ? styles['market-row__funding--negative'] : ''}`}>
        {ticker ? formatFundingRate(ticker.fundingRate) : '—'}
      </td>

    </tr>
  );
}

export default memo(MarketRow);
