import React from 'react';
import { Button } from '../../../../components/Button';
import styles from './GameControls.module.css';

export interface GameControlsProps {
  onNewGame: () => void;
  onUndo: () => void;
  onReset: () => void;
  canUndo: boolean;
}

export const GameControls: React.FC<GameControlsProps> = ({
  onNewGame,
  onUndo,
  onReset,
  canUndo
}) => {
  return (
    <div className={styles.controls}>
      <Button onClick={onNewGame}>新しいゲーム</Button>
      <Button onClick={onUndo} disabled={!canUndo}>元に戻す</Button>
      <Button onClick={onReset}>リセット</Button>
    </div>
  );
};