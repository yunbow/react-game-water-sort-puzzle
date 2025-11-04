import { useState, useCallback, useEffect, useRef } from 'react';
import { GameState, Tube, Difficulty, GameHistory } from './types';
import { GAME_CONFIG, WATER_COLORS } from '../../Config';

const initialGameState: GameState = {
  tubes: [],
  selectedTube: null,
  moves: 0,
  timeLeft: 300,
  gameStarted: false,
  isCompleted: false,
  currentDifficulty: 'easy'
};

export const useWaterSortGame = () => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [history, setHistory] = useState<GameHistory[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const generateTubes = useCallback((tubeCount: number, colorCount: number): Tube[] => {
    const tubes: Tube[] = [];
    const filledTubes = tubeCount - 2;
    const layers: string[] = [];

    for (let i = 0; i < colorCount; i++) {
      for (let j = 0; j < 4; j++) {
        layers.push(WATER_COLORS[i]);
      }
    }

    for (let i = layers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [layers[i], layers[j]] = [layers[j], layers[i]];
    }

    for (let i = 0; i < filledTubes; i++) {
      tubes.push([]);
    }

    let layerIndex = 0;
    for (let i = 0; i < filledTubes; i++) {
      for (let j = 0; j < 4 && layerIndex < layers.length; j++) {
        tubes[i].push(layers[layerIndex++] as any);
      }
    }

    for (let i = 0; i < 2; i++) {
      tubes.push([]);
    }

    for (let i = 0; i < 50; i++) {
      const fromTube = Math.floor(Math.random() * tubes.length);
      const toTube = Math.floor(Math.random() * tubes.length);

      if (fromTube !== toTube && canMoveInternal(tubes, fromTube, toTube)) {
        const water = tubes[fromTube].pop();
        if (water) {
          tubes[toTube].push(water);
        }
      }
    }

    return tubes;
  }, []);

  const canMoveInternal = (tubes: Tube[], fromIndex: number, toIndex: number): boolean => {
    const fromTube = tubes[fromIndex];
    const toTube = tubes[toIndex];

    if (fromTube.length === 0) return false;
    if (toTube.length >= 4) return false;

    const fromColor = fromTube[fromTube.length - 1];
    const toColor = toTube.length > 0 ? toTube[toTube.length - 1] : null;

    return toColor === null || toColor === fromColor;
  };

  const checkWin = useCallback((tubes: Tube[]): boolean => {
    return tubes.every(tube => {
      if (tube.length === 0) return true;
      if (tube.length !== 4) return false;
      return tube.every(color => color === tube[0]);
    });
  }, []);

  const startTimer = useCallback(() => {
    if (timerRef.current) return;

    timerRef.current = setInterval(() => {
      setGameState(prev => {
        if (prev.timeLeft <= 0) {
          return { ...prev, timeLeft: 0 };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const initGame = useCallback((difficulty: Difficulty = 'easy') => {
    stopTimer();
    const config = GAME_CONFIG[difficulty];
    const newTubes = generateTubes(config.tubes, config.colors);

    setGameState({
      tubes: newTubes,
      selectedTube: null,
      moves: 0,
      timeLeft: config.timeLimit,
      gameStarted: false,
      isCompleted: false,
      currentDifficulty: difficulty
    });
    setHistory([]);
  }, [generateTubes, stopTimer]);

  const selectTube = useCallback((index: number) => {
    if (gameState.isCompleted) return;

    if (!gameState.gameStarted) {
      setGameState(prev => ({ ...prev, gameStarted: true }));
      startTimer();
    }

    setGameState(prev => {
      if (prev.selectedTube === null) {
        if (prev.tubes[index].length > 0) {
          return { ...prev, selectedTube: index };
        }
        return prev;
      } else if (prev.selectedTube === index) {
        return { ...prev, selectedTube: null };
      } else {
        if (canMoveInternal(prev.tubes, prev.selectedTube, index)) {
          const newTubes = [...prev.tubes];
          const fromTube = [...newTubes[prev.selectedTube]];
          const toTube = [...newTubes[index]];
          const color = fromTube[fromTube.length - 1];

          let moveCount = 0;
          for (let i = fromTube.length - 1; i >= 0; i--) {
            if (fromTube[i] === color && toTube.length + moveCount < 4) {
              moveCount++;
            } else {
              break;
            }
          }

          for (let i = 0; i < moveCount; i++) {
            const water = fromTube.pop();
            if (water) {
              toTube.push(water);
            }
          }

          newTubes[prev.selectedTube] = fromTube;
          newTubes[index] = toTube;

          setHistory(prevHistory => [...prevHistory, { tubes: prev.tubes }]);

          const isCompleted = checkWin(newTubes);
          if (isCompleted) {
            stopTimer();
          }

          return {
            ...prev,
            tubes: newTubes,
            selectedTube: null,
            moves: prev.moves + 1,
            isCompleted
          };
        }
        return { ...prev, selectedTube: null };
      }
    });
  }, [gameState.isCompleted, gameState.gameStarted, gameState.selectedTube, startTimer, checkWin, stopTimer]);

  const undoMove = useCallback(() => {
    if (history.length > 0) {
      const lastState = history[history.length - 1];
      setGameState(prev => ({
        ...prev,
        tubes: lastState.tubes,
        selectedTube: null,
        moves: Math.max(0, prev.moves - 1),
        isCompleted: false
      }));
      setHistory(prev => prev.slice(0, -1));
    }
  }, [history]);

  useEffect(() => {
    if (gameState.timeLeft <= 0 && gameState.gameStarted) {
      stopTimer();
    }
  }, [gameState.timeLeft, gameState.gameStarted, stopTimer]);

  useEffect(() => {
    initGame();
    return () => {
      stopTimer();
    };
  }, [initGame, stopTimer]);

  return {
    gameState,
    initGame,
    selectTube,
    undoMove,
    canUndo: history.length > 0,
    isGameOver: gameState.timeLeft <= 0 && gameState.gameStarted
  };
};