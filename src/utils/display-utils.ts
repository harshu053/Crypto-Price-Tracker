export function formatPrice(price: number | undefined | null): string {
  if (price == null || isNaN(price)) return '—';
  if (price >= 10000) return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (price >= 1) return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
  return price.toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 6 });
}

export function formatChange(pct: number | undefined | null): string {
  if (pct == null || isNaN(pct)) return '0.00%';
  const sign = pct > 0 ? '+' : '';
  return `${sign}${pct.toFixed(2)}%`;
}

export function formatVolume(vol: number | undefined | null): string {
  if (vol == null || isNaN(vol)) return '—';
  if (vol >= 1_000_000_000) return `${(vol / 1_000_000_000).toFixed(2)}B`;
  if (vol >= 1_000_000) return `${(vol / 1_000_000).toFixed(2)}M`;
  if (vol >= 1_000) return `${(vol / 1_000).toFixed(2)}K`;
  return vol.toFixed(2);
}

export function formatFundingRate(rate: number | undefined | null): string {
  if (rate == null || isNaN(rate)) return '—';
  const sign = rate > 0 ? '+' : '';
  return `${sign}${(rate * 100).toFixed(4)}%`;
}

export function formatTime(ts: number | undefined | null): string {
  if (ts == null) return '—';
  // Server sends microseconds (Date.now() * 1000) — convert to milliseconds
  const ms = ts > 1e13 ? Math.floor(ts / 1000) : ts;
  const d = new Date(ms);
  return d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export function formatSpread(spread: number): string {
  return formatPrice(spread);
}

export function getChangeClass(pct: number | undefined | null): string {
  if (pct == null) return '';
  if (pct > 0) return 'positive';
  if (pct < 0) return 'negative';
  return '';
}
