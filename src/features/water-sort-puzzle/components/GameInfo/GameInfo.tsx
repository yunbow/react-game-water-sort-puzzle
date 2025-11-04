import React from 'react';
import { Difficulty } from '../../types';
import { DIFFICULTY_LABELS } from '../../../../Config';
import styles from './GameInfo.module.css';

export interface GameInfoProps {
  moves: number;
  timeLeft: number;
  difficulty: Difficulty;
}

export const GameInfo: React.FC<GameInfoProps> = ({
  moves,
  timeLeft,
  difficulty
}) => {
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const isWarning = timeLeft <= 30;

  return (
    <div className={styles.gameInfo}>
      <div className={styles.infoItem}>
        試行回数: <span>{moves}</span>
      </div>
      <div className={`${styles.infoItem} ${styles.timer} ${isWarning ? styles.warning : ''}`}>
        時間: {formatTime(timeLeft)}
      </div>
      <div className={styles.infoItem}>
        難易度: <span>{DIFFICULTY_LABELS[difficulty]}</span>
      </div>
    </div>
  );
};