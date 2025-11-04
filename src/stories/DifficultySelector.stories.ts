import type { Meta, StoryObj } from '@storybook/react';
import { DifficultySelector } from '../features/water-sort-puzzle/components/DifficultySelector';

const meta = {
  title: 'Features/WaterSortPuzzle/DifficultySelector',
  component: DifficultySelector,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DifficultySelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Easy: Story = {
  args: {
    currentDifficulty: 'easy',
    onDifficultyChange: () => {},
  },
};

export const Medium: Story = {
  args: {
    currentDifficulty: 'medium',
    onDifficultyChange: () => {},
  },
};

export const Hard: Story = {
  args: {
    currentDifficulty: 'hard',
    onDifficultyChange: () => {},
  },
};