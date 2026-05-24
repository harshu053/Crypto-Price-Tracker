const STORAGE_KEY = 'crypto_favorites';

export function getFavorites(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set<string>(JSON.parse(raw) as string[]) : new Set();
  } catch {
    return new Set();
  }
}

export function saveFavorites(favorites: Set<string>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...favorites]));
}

export function toggleFavorite(symbol: string): Set<string> {
  const current = getFavorites();
  if (current.has(symbol)) {
    current.delete(symbol);
  } else {
    current.add(symbol);
  }
  saveFavorites(current);
  return current;
}
