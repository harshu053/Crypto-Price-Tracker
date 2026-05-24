import { useState, useMemo, useCallback } from 'react';
import TabBar from './tab-bar';
import SearchBar from './search-bar';
import MarketsTable from './markets-table';
import Carousel from './carousel';
import EmptyState from '../common/empty-state';
import { useTicker } from '../../utils/use-ticker';
import { useFavorites } from '../../utils/use-favorites';
import { ALL_SYMBOLS, SYMBOL_MAP } from '../../constants/symbols.constants';
import type { SortKey, SortDir } from '../../types/market.types';
import styles from './markets.module.scss';

export default function Markets() {
  const [tab, setTab] = useState<'all' | 'favorites'>('all');
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const tickers = useTicker(ALL_SYMBOLS);
  const { favorites, toggle } = useFavorites();

  const handleSort = useCallback((key: SortKey) => {
    setSortKey((prev) => {
      if (prev === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
      else setSortDir('desc');
      return key;
    });
  }, []);

  const filteredSymbols = useMemo(() => {
    let symbols = tab === 'favorites'
      ? ALL_SYMBOLS.filter((s) => favorites.has(s))
      : ALL_SYMBOLS;

    if (query) {
      const q = query.toLowerCase();
      symbols = symbols.filter(
        (s) => s.toLowerCase().includes(q) || (SYMBOL_MAP[s] ?? '').toLowerCase().includes(q)
      );
    }

    if (!sortKey) return symbols;

    return [...symbols].sort((a, b) => {
      const ta = tickers[a];
      const tb = tickers[b];
      let aVal = 0;
      let bVal = 0;

      if (sortKey === 'symbol') {
        return sortDir === 'asc' ? a.localeCompare(b) : b.localeCompare(a);
      }
      if (sortKey === 'lastPrice')            { aVal = ta?.lastPrice ?? 0;            bVal = tb?.lastPrice ?? 0; }
      if (sortKey === 'priceChangePercent24h') { aVal = ta?.priceChangePercent24h ?? 0; bVal = tb?.priceChangePercent24h ?? 0; }
      if (sortKey === 'volume24h')             { aVal = ta?.volume24h ?? 0;             bVal = tb?.volume24h ?? 0; }
      if (sortKey === 'fundingRate')           { aVal = ta?.fundingRate ?? 0;           bVal = tb?.fundingRate ?? 0; }

      return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
    });
  }, [tab, query, tickers, favorites, sortKey, sortDir]);

  return (
    <div className={styles['markets']}>
      <Carousel tickers={tickers} />

      <div className={styles['markets__controls']}>
        <TabBar active={tab} onChange={setTab} />
        <SearchBar onSearch={setQuery} />
      </div>

      {filteredSymbols.length === 0 ? (
        <EmptyState
          message={tab === 'favorites' ? 'No favorites yet' : 'No results found'}
          hint={tab === 'favorites' ? 'Star any symbol to add it here' : 'Try a different search term'}
        />
      ) : (
        <MarketsTable
          symbols={filteredSymbols}
          tickers={tickers}
          favorites={favorites}
          onToggleFavorite={toggle}
          sortKey={sortKey}
          sortDir={sortDir}
          onSort={handleSort}
        />
      )}
    </div>
  );
}
