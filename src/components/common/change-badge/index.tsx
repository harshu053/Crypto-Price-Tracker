import styles from './change-badge.module.scss';
import { formatChange } from '../../../utils/display-utils';

interface ChangeBadgeProps {
  value: number | undefined | null;
  showIcon?: boolean;
}

export default function ChangeBadge({ value, showIcon = true }: ChangeBadgeProps) {
  const isPositive = (value ?? 0) > 0;
  const isNegative = (value ?? 0) < 0;

  const cls = [
    styles['change-badge'],
    isPositive ? styles['change-badge--positive'] : '',
    isNegative ? styles['change-badge--negative'] : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={cls}>
      {showIcon && (isPositive ? '▲' : isNegative ? '▼' : '')}
      {formatChange(value)}
    </span>
  );
}
