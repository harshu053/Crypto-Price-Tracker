import { useState, useEffect } from 'react';
import Icon from '../../common/icon';
import styles from './search-bar.module.scss';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export default function SearchBar({ onSearch, placeholder = 'Search by name or symbol...' }: SearchBarProps) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => onSearch(value.trim()), 200);
    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <div className={styles['search-bar']}>
      <Icon iconName="search" size={15} className={styles['search-bar__icon']} />
      <input
        className={styles['search-bar__input']}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
      />
      {value && (
        <button className={styles['search-bar__clear']} onClick={() => setValue('')} aria-label="Clear search">
          <Icon iconName="x" size={14} />
        </button>
      )}
    </div>
  );
}
