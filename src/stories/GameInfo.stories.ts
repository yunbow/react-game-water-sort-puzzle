import type { Meta, StoryObj } from '@storybook/react';
import { GameInfo } from '../features/water-sort-puzzle/components/GameInfo';

const meta = {
  title: 'Features/WaterSortPuzzle/GameInfo',
  component: GameInfo,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof GameInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    moves: 15,
    timeLeft: 180,
    difficulty: 'medium',
  },
};

export const Warning: Story = {
  args: {
    moves: 25,
    timeLeft: 25,
    difficulty: 'hard',
  },
};

export const Easy: Story = {
  args: {
    moves: 5,
    timeLeft: 280,
    difficulty: 'easy',
  },
};