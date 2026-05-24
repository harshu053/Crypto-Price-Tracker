import styles from './loading-spinner.module.scss';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

export default function LoadingSpinner({ size = 'md', text }: LoadingSpinnerProps) {
  return (
    <div className={styles['spinner-wrap']}>
      <div className={`${styles['spinner']} ${styles[`spinner--${size}`]}`} />
      {text && <span className={styles['spinner__text']}>{text}</span>}
    </div>
  );
}
