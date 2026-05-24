import { formatPrice, formatVolume, formatFundingRate } from '../../../utils/display-utils';
import type { TickerMessage } from '../../../types/market.types';
import styles from './ticker-stats.module.scss';

interface TickerStatsProps {
  ticker: TickerMessage | undefined;
}

interface StatItemProps {
  label: string;
  value: string;
  colorClass?: string;
}

function StatItem({ label, value, colorClass }: StatItemProps) {
  return (
    <div className={styles['stat-item']}>
      <span className={styles['stat-item__label']}>{label}</span>
      <span className={`${styles['stat-item__value']} ${colorClass ?? ''}`}>{value}</span>
    </div>
  );
}

export default function TickerStats({ ticker }: TickerStatsProps) {
  const fundingRate = ticker?.fundingRate ?? 0;

  return (
    <div className={styles['ticker-stats']}>
      <StatItem label="Mark Price" value={formatPrice(ticker?.markPrice)} />
      <StatItem label="24H High" value={formatPrice(ticker?.high24h)} colorClass="positive" />
      <StatItem label="24H Low" value={formatPrice(ticker?.low24h)} colorClass="negative" />
      <StatItem label="24H Volume" value={formatVolume(ticker?.volume24h)} />
      <StatItem
        label="Funding Rate"
        value={formatFundingRate(ticker?.fundingRate)}
        colorClass={fundingRate > 0 ? 'positive' : fundingRate < 0 ? 'negative' : ''}
      />
    </div>
  );
}
