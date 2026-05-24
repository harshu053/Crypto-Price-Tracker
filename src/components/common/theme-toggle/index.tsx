import Icon from '../icon';
import { useTheme } from '../../../utils/use-theme';
import styles from './theme-toggle.module.scss';

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      className={styles['theme-toggle']}
      onClick={toggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? <Icon iconName="sun" size={18} /> : <Icon iconName="moon" size={18} />}
    </button>
  );
}
