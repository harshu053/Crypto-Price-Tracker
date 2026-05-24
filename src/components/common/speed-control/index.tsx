import { useState } from 'react';
import { setSpeedPreset, type SpeedPreset } from '../../../services/speed.service';
import styles from './speed-control.module.scss';

export default function SpeedControl() {
  const [active, setActive] = useState<SpeedPreset>('normal');

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const preset = e.target.value as SpeedPreset;
    setActive(preset);
    await setSpeedPreset(preset);
  };

  return (
    <div className={styles['speed-control']}>
      <label className={styles['speed-control__label']} htmlFor="speed-select">
        Frequency
      </label>
      <select
        id="speed-select"
        className={styles['speed-control__select']}
        value={active}
        onChange={handleChange}
      >
        <option value="normal">Normal</option>
        <option value="fast">Fast</option>
        <option value="extreme">Extreme</option>
      </select>
    </div>
  );
}
