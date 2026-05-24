import { useState, useCallback } from 'react';
import { getFavorites, toggleFavorite } from '../store/favorites.store';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<string>>(() => getFavorites());

  const toggle = useCallback((symbol: string) => {
    const updated = toggleFavorite(symbol);
    setFavorites(new Set(updated));
  }, []);

  const isFavorite = useCallback(
    (symbol: string) => favorites.has(symbol),
    [favorites]
  );

  return { favorites, toggle, isFavorite };
}
