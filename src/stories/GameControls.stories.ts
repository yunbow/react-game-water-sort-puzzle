import type { Meta, StoryObj } from '@storybook/react';
import { GameControls } from '../features/water-sort-puzzle/components/GameControls';

const meta = {
  title: 'Features/WaterSortPuzzle/GameControls',
  component: GameControls,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof GameControls>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onNewGame: () => {},
    onUndo: () => {},
    onReset: () => {},
    canUndo: true,
  },
};

export const UndoDisabled: Story = {
  args: {
    onNewGame: () => {},
    onUndo: () => {},
    onReset: () => {},
    canUndo: false,
  },
};