import React from 'react';
import { Button } from '../../../../components/Button';
import styles from './VictoryModal.module.css';

export interface VictoryModalProps {
  isVisible: boolean;
  moves: number;
  elapsedTime: number;
  onNewGame: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  isVisible,
  moves,
  elapsedTime,
  onNewGame
}) => {
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (!isVisible) return null;

  return (
    <div className={styles.victoryMessage}>
      <h2>🎉 おめでとうございます！ 🎉</h2>
      <p>パズルをクリアしました！</p>
      <p>試行回数: <span>{moves}</span></p>
      <p>経過時間: <span>{formatTime(elapsedTime)}</span></p>
      <Button onClick={onNewGame}>もう一度遊ぶ</Button>
    </div>
  );
};