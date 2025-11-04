import React from 'react';
import { WaterColor } from '../../types';
import styles from './Tube.module.css';

export interface TubeProps {
  waters: WaterColor[];
  isSelected: boolean;
  onClick: () => void;
  isAnimating?: boolean;
}

export const Tube: React.FC<TubeProps> = ({
  waters,
  isSelected,
  onClick,
  isAnimating = false
}) => {
  return (
    <div
      className={`${styles.tube} ${isSelected ? styles.selected : ''}`}
      onClick={onClick}
    >
      {waters.map((color, index) => (
        <div
          key={index}
          className={`${styles.waterLayer} ${styles[`color${color.charAt(0).toUpperCase()}${color.slice(1)}`]} ${isAnimating ? styles.moving : ''}`}
          style={{ bottom: `${index * 25}%` }}
        />
      ))}
    </div>
  );
};