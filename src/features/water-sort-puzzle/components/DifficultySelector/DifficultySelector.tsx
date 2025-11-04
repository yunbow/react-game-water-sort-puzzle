import React from 'react';
import { Button } from '../../../../components/Button';
import { Difficulty } from '../../types';
import { DIFFICULTY_LABELS } from '../../../../Config';
import styles from './DifficultySelector.module.css';

export interface DifficultySelectorProps {
  currentDifficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
}

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  currentDifficulty,
  onDifficultyChange
}) => {
  const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];

  return (
    <div className={styles.difficultySelector}>
      {difficulties.map((difficulty) => (
        <Button
          key={difficulty}
          variant="secondary"
          onClick={() => onDifficultyChange(difficulty)}
          className={currentDifficulty === difficulty ? styles.active : ''}
        >
          {DIFFICULTY_LABELS[difficulty]}
        </Button>
      ))}
    </div>
  );
};