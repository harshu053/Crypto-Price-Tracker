import { memo } from 'react';
import styles from './mini-chart.module.scss';

const W = 80;
const H = 32;

interface MiniChartProps {
  points: number[];
}

function MiniChart({ points }: MiniChartProps) {
  if (points.length < 2) {
    return <span className={styles['mini-chart__empty']}>—</span>;
  }

  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  const isUp = points[points.length - 1] >= points[0];
  const color = isUp ? 'var(--color-positive)' : 'var(--color-negative)';

  const n = points.length;
  const polyPoints = points
    .map((p, i) => {
      const x = (i / (n - 1)) * (W - 2) + 1;
      const y = H - 1 - ((p - min) / range) * (H - 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className={styles['mini-chart']}>
      <polyline
        points={polyPoints}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default memo(MiniChart);
