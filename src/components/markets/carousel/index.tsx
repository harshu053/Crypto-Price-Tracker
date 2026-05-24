import { useState, useCallback, useEffect, useRef } from 'react';
import Icon from '../../common/icon';
import TopCoinsSlide from './top-coins-slide';
import type { TickerMessage } from '../../../types/market.types';
import styles from './carousel.module.scss';

interface Slide {
  type: 'top-coins' | 'image';
  src?: string;
  alt?: string;
}

const SLIDES: Slide[] = [
  { type: 'top-coins' },
  { type: 'image', src: '/image-1.png', alt: 'Promotion 1' },
  { type: 'image', src: '/image-2.png', alt: 'Promotion 2' },
  { type: 'image', src: '/image-3.png', alt: 'Promotion 3' },
  { type: 'image', src: '/image-4.png', alt: 'Promotion 4' },
];

const CARD_WIDTH = 300;
const GAP = 12;
const STEP = CARD_WIDTH + GAP;
const TOTAL_TRACK = SLIDES.length * CARD_WIDTH + (SLIDES.length - 1) * GAP;

interface CarouselProps {
  tickers: Record<string, TickerMessage>;
}

export default function Carousel({ tickers }: CarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [offset, setOffset] = useState(0);

  // Measure viewport and update on resize
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setViewportWidth(el.clientWidth));
    ro.observe(el);
    setViewportWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  // Max scroll: stop when last card's right edge aligns with viewport right edge
  const maxOffset = Math.max(0, TOTAL_TRACK - viewportWidth);

  const isFirst = offset === 0;
  const isLast = viewportWidth > 0 && offset >= maxOffset;

  const next = useCallback(() => {
    setOffset((prev) => Math.min(prev + STEP, maxOffset));
  }, [maxOffset]);

  const prev = useCallback(() => {
    setOffset((prev) => Math.max(prev - STEP, 0));
  }, []);

  return (
    <div className={styles['carousel']}>
      <div className={styles['carousel__viewport']} ref={viewportRef}>
        <div
          className={styles['carousel__track']}
          style={{ transform: `translateX(-${offset}px)` }}
        >
          {SLIDES.map((slide, i) => (
            <div key={i} className={styles['carousel__slide']}>
              {slide.type === 'top-coins' ? (
                <TopCoinsSlide tickers={tickers} />
              ) : (
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className={styles['carousel__image']}
                  draggable={false}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <button
        className={`${styles['carousel__btn']} ${styles['carousel__btn--prev']}`}
        onClick={prev}
        disabled={isFirst}
        aria-label="Previous slide"
      >
        <Icon iconName="chevron-left" size={16} />
      </button>
      <button
        className={`${styles['carousel__btn']} ${styles['carousel__btn--next']}`}
        onClick={next}
        disabled={isLast}
        aria-label="Next slide"
      >
        <Icon iconName="chevron-right" size={16} />
      </button>
    </div>
  );
}
