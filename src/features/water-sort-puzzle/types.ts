export type WaterColor = 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'orange' | 'cyan' | 'pink';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface DifficultyConfig {
  tubes: number;
  colors: number;
  timeLimit: number;
}

export interface GameConfig {
  [key: string]: DifficultyConfig;
}

export type Tube = WaterColor[];

export interface GameState {
  tubes: Tube[];
  selectedTube: number | null;
  moves: number;
  timeLeft: number;
  gameStarted: boolean;
  isCompleted: boolean;
  currentDifficulty: Difficulty;
}

export interface GameHistory {
  tubes: Tube[];
}