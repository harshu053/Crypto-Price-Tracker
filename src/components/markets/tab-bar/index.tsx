import Icon from '../../common/icon';
import styles from './tab-bar.module.scss';

type Tab = 'all' | 'favorites';

interface TabBarProps {
  active: Tab;
  onChange: (tab: Tab) => void;
}

export default function TabBar({ active, onChange }: TabBarProps) {
  return (
    <div className={styles['tab-bar']}>
      <button
        className={`${styles['tab-bar__tab']} ${active === 'all' ? styles['tab-bar__tab--active'] : ''}`}
        onClick={() => onChange('all')}
      >
        All
      </button>
      <button
        className={`${styles['tab-bar__tab']} ${active === 'favorites' ? styles['tab-bar__tab--active'] : ''}`}
        onClick={() => onChange('favorites')}
      >
        <Icon iconName="star" size={13} fill={active === 'favorites' ? 'currentColor' : 'none'} />
        Favorites
      </button>
    </div>
  );
}
