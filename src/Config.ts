import { GameConfig, WaterColor } from './features/water-sort-puzzle/types';

export const GAME_CONFIG: GameConfig = {
  easy: { tubes: 5, colors: 3, timeLimit: 300 },
  medium: { tubes: 7, colors: 4, timeLimit: 240 },
  hard: { tubes: 9, colors: 5, timeLimit: 180 }
};

export const WATER_COLORS: WaterColor[] = [
  'red', 'blue', 'green', 'yellow',
  'purple', 'orange', 'cyan', 'pink'
];

export const DIFFICULTY_LABELS = {
  easy: '簡単',
  medium: '普通',
  hard: '難しい'
} as const;