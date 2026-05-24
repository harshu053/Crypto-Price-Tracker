import Icon from '../icon';
import styles from './empty-state.module.scss';

interface EmptyStateProps {
  message?: string;
  hint?: string;
}

export default function EmptyState({ message = 'No results', hint }: EmptyStateProps) {
  return (
    <div className={styles['empty-state']}>
      <Icon iconName="star" size={32} className={styles['empty-state__icon']} />
      <p className={styles['empty-state__message']}>{message}</p>
      {hint && <p className={styles['empty-state__hint']}>{hint}</p>}
    </div>
  );
}
