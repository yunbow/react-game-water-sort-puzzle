import React from 'react';
import { Tube } from '../Tube';
import { Tube as TubeType } from '../../types';
import styles from './TubesContainer.module.css';

export interface TubesContainerProps {
  tubes: TubeType[];
  selectedTube: number | null;
  onTubeClick: (index: number) => void;
}

export const TubesContainer: React.FC<TubesContainerProps> = ({
  tubes,
  selectedTube,
  onTubeClick
}) => {
  return (
    <div className={styles.tubesContainer}>
      {tubes.map((tube, index) => (
        <Tube
          key={index}
          waters={tube}
          isSelected={selectedTube === index}
          onClick={() => onTubeClick(index)}
        />
      ))}
    </div>
  );
};