import { HTTP_API_URL } from '../constants/url.constants';

export type SpeedPreset = 'normal' | 'fast' | 'extreme';

const PRESETS: Record<SpeedPreset, Record<string, { min: number; max: number }>> = {
  normal: {
    'v2/ticker':    { min: 10, max: 50 },
    'l2_orderbook': { min: 10, max: 40 },
    'all_trades':   { min: 5,  max: 20 },
    'candlestick':  { min: 5,  max: 20 },
  },
  fast: {
    'v2/ticker':    { min: 5, max: 15 },
    'l2_orderbook': { min: 5, max: 15 },
    'all_trades':   { min: 2, max: 8  },
    'candlestick':  { min: 2, max: 8  },
  },
  extreme: {
    'v2/ticker':    { min: 1, max: 1 },
    'l2_orderbook': { min: 1, max: 1 },
    'all_trades':   { min: 1, max: 1 },
    'candlestick':  { min: 1, max: 1 },
  },
};

export async function setSpeedPreset(preset: SpeedPreset): Promise<void> {
  await fetch(`${HTTP_API_URL}/intervals`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(PRESETS[preset]),
  });
}
