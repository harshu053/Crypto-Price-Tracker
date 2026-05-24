import Icon from '../icon';
import styles from './favorite-button.module.scss';

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: (e: React.MouseEvent) => void;
  size?: number;
}

export default function FavoriteButton({ isFavorite, onToggle, size = 16 }: FavoriteButtonProps) {
  return (
    <button
      className={`${styles['favorite-btn']} ${isFavorite ? styles['favorite-btn--active'] : ''}`}
      onClick={onToggle}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Icon iconName="star" size={size} fill={isFavorite ? 'currentColor' : 'none'} />
    </button>
  );
}
