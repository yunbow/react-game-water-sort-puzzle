import React, { useEffect } from 'react';
import { useWaterSortGame } from '../useWaterSortGame';
import { GameInfo } from '../components/GameInfo';
import { DifficultySelector } from '../components/DifficultySelector';
import { TubesContainer } from '../components/TubesContainer';
import { GameControls } from '../components/GameControls';
import { VictoryModal } from '../components/VictoryModal';
import { Difficulty } from '../types';
import { GAME_CONFIG } from '../../../Config';
import styles from './WaterSortPuzzleGame.module.css';

export const WaterSortPuzzleGame: React.FC = () => {
  const {
    gameState,
    initGame,
    selectTube,
    undoMove,
    canUndo,
    isGameOver
  } = useWaterSortGame();

  const handleDifficultyChange = (difficulty: Difficulty) => {
    initGame(difficulty);
  };

  const handleNewGame = () => {
    initGame(gameState.currentDifficulty);
  };

  const handleReset = () => {
    initGame(gameState.currentDifficulty);
  };

  const getElapsedTime = () => {
    const config = GAME_CONFIG[gameState.currentDifficulty];
    return config.timeLimit - gameState.timeLeft;
  };

  useEffect(() => {
    if (isGameOver) {
      alert('時間切れです！新しいゲームを始めてください。');
    }
  }, [isGameOver]);

  return (
    <div className={styles.gameContainer}>
      <h1>ウォーターソートパズル</h1>

      <GameInfo
        moves={gameState.moves}
        timeLeft={gameState.timeLeft}
        difficulty={gameState.currentDifficulty}
      />

      <DifficultySelector
        currentDifficulty={gameState.currentDifficulty}
        onDifficultyChange={handleDifficultyChange}
      />

      <TubesContainer
        tubes={gameState.tubes}
        selectedTube={gameState.selectedTube}
        onTubeClick={selectTube}
      />

      <GameControls
        onNewGame={handleNewGame}
        onUndo={undoMove}
        onReset={handleReset}
        canUndo={canUndo}
      />

      <VictoryModal
        isVisible={gameState.isCompleted}
        moves={gameState.moves}
        elapsedTime={getElapsedTime()}
        onNewGame={handleNewGame}
      />
    </div>
  );
};