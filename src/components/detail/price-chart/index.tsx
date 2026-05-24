import { memo, useState } from 'react';
import { useCandles } from '../../../utils/use-candles';
import styles from './price-chart.module.scss';

const TABS = ['Candlestick'] as const;
type Tab = typeof TABS[number];

const CANDLE_W = 8;   // body width in SVG units
const GAP = 4;        // gap between candles
const STEP = CANDLE_W + GAP;
const PAD_Y = 8;      // vertical padding inside viewBox

interface PriceChartProps {
  symbol: string;
}

function PriceChart({ symbol }: PriceChartProps) {
  const [activeTab, setActiveTab] = useState<Tab>('Candlestick');
  const candles = useCandles(symbol);

  let chartContent: React.ReactNode;

  if (candles.length < 2) {
    chartContent = (
      <div className={styles['price-chart__loading']}>
        <span className={styles['price-chart__loading-dot']} />
        <span>
          Collecting data…
          <span className={styles['price-chart__loading-hint']}>Candlestick will appear after 1 minute</span>
        </span>
      </div>
    );
  } else {
    const highs = candles.map((c) => c.high);
    const lows  = candles.map((c) => c.low);
    const globalMin = Math.min(...lows);
    const globalMax = Math.max(...highs);
    const range = globalMax - globalMin || 1;

    const n = candles.length;
    const vw = n * STEP + GAP;
    const vh = 200;

    const toY = (price: number) =>
      PAD_Y + ((globalMax - price) / range) * (vh - PAD_Y * 2);

    const candleEls = candles.map((c, i) => {
      const x = GAP + i * STEP;
      const isUp = c.close >= c.open;
      const color = isUp ? 'var(--color-positive)' : 'var(--color-negative)';

      const bodyTop    = toY(Math.max(c.open, c.close));
      const bodyBottom = toY(Math.min(c.open, c.close));
      const bodyH      = Math.max(bodyBottom - bodyTop, 1);

      const wickX = x + CANDLE_W / 2;

      return (
        <g key={c.timestamp}>
          {/* wick */}
          <line
            x1={wickX} y1={toY(c.high)}
            x2={wickX} y2={toY(c.low)}
            stroke={color}
            strokeWidth="1"
          />
          {/* body */}
          <rect
            x={x}
            y={bodyTop}
            width={CANDLE_W}
            height={bodyH}
            fill={isUp ? color : color}
            opacity={isUp ? 0.9 : 1}
          />
        </g>
      );
    });

    chartContent = (
      <svg
        viewBox={`0 0 ${vw} ${vh}`}
        preserveAspectRatio="none"
        className={styles['price-chart__svg']}
      >
        {candleEls}
      </svg>
    );
  }

  return (
    <div className={styles['price-chart']}>
      <div className={styles['price-chart__tabs']}>
        {TABS.map((tab) => (
          <button
            key={tab}
            className={[
              styles['price-chart__tab'],
              activeTab === tab ? styles['price-chart__tab--active'] : '',
            ].filter(Boolean).join(' ')}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      {chartContent}
    </div>
  );
}

export default memo(PriceChart);
