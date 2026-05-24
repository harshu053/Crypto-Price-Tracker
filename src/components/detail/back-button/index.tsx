import Icon from '../../common/icon';
import { useNavigate } from 'react-router-dom';
import styles from './back-button.module.scss';

export default function BackButton() {
  const navigate = useNavigate();
  return (
    <button className={styles['back-btn']} onClick={() => navigate('/markets')} aria-label="Back to markets">
      <Icon iconName="arrow-left" size={16} />
      <span>Markets</span>
    </button>
  );
}
