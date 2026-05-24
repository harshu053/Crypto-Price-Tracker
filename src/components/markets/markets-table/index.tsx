import { memo } from 'react';
import Icon from '../../common/icon';
import MarketRow from '../market-row';
import type { TickerMessage, SortKey, SortDir } from '../../../types/market.types';
import styles from './markets-table.module.scss';

interface MarketsTableProps {
  symbols: string[];
  tickers: Record<string, TickerMessage>;
  favorites: Set<string>;
  onToggleFavorite: (symbol: string) => void;
  sortKey: SortKey | null;
  sortDir: SortDir;
  onSort: (key: SortKey) => void;
}

function SortIcon({ column, current, dir }: { column: SortKey; current: SortKey | null; dir: SortDir }) {
  if (column !== current) return <Icon iconName="chevrons-up-down" size={12} className={styles['sort-icon']} />;
  return dir === 'asc'
    ? <Icon iconName="chevron-up" size={12} className={`${styles['sort-icon']} ${styles['sort-icon--active']}`} />
    : <Icon iconName="chevron-down" size={12} className={`${styles['sort-icon']} ${styles['sort-icon--active']}`} />;
}

function MarketsTable({ symbols, tickers, favorites, onToggleFavorite, sortKey, sortDir, onSort }: MarketsTableProps) {

  return (
    <div className={styles['table-wrap']}>
      <table className={styles['markets-table']}>
        <thead>
          <tr>
            <th className={styles['markets-table__th-star']} />
            <th className={styles['markets-table__th']} onClick={() => onSort('symbol')}>
              Contract <SortIcon column="symbol" current={sortKey} dir={sortDir} />
            </th>
            <th className={`${styles['markets-table__th']} ${styles['markets-table__th--desktop']}`}>
              Description
            </th>
            <th className={`${styles['markets-table__th']} ${styles['markets-table__th--right']}`} onClick={() => onSort('lastPrice')}>
              Last Price <SortIcon column="lastPrice" current={sortKey} dir={sortDir} />
            </th>
            <th className={`${styles['markets-table__th']} ${styles['markets-table__th--right']}`} onClick={() => onSort('priceChangePercent24h')}>
              24h Change <SortIcon column="priceChangePercent24h" current={sortKey} dir={sortDir} />
            </th>
            <th className={`${styles['markets-table__th']} ${styles['markets-table__th--right']} ${styles['markets-table__th--vol']}`} onClick={() => onSort('volume24h')}>
              24h Volume <SortIcon column="volume24h" current={sortKey} dir={sortDir} />
            </th>
            <th className={`${styles['markets-table__th']} ${styles['markets-table__th--right']} ${styles['markets-table__th--hilo']}`}>
              24h Prices
            </th>
            <th className={`${styles['markets-table__th']} ${styles['markets-table__th--right']} ${styles['markets-table__th--desktop']}`} onClick={() => onSort('fundingRate')}>
              Funding <SortIcon column="fundingRate" current={sortKey} dir={sortDir} />
            </th>
          </tr>
        </thead>
        <tbody>
          {symbols.map((symbol) => (
            <MarketRow
              key={symbol}
              symbol={symbol}
              ticker={tickers[symbol]}
              isFavorite={favorites.has(symbol)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default memo(MarketsTable);
