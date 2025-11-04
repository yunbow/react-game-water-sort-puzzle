import type { Meta, StoryObj } from '@storybook/react';
import { Tube } from '../features/water-sort-puzzle/components/Tube';

const meta = {
  title: 'Features/WaterSortPuzzle/Tube',
  component: Tube,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Tube>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    waters: [],
    isSelected: false,
    onClick: () => {},
  },
};

export const HalfFull: Story = {
  args: {
    waters: ['red', 'blue'],
    isSelected: false,
    onClick: () => {},
  },
};

export const Full: Story = {
  args: {
    waters: ['red', 'red', 'red', 'red'],
    isSelected: false,
    onClick: () => {},
  },
};

export const Selected: Story = {
  args: {
    waters: ['blue', 'green'],
    isSelected: true,
    onClick: () => {},
  },
};

export const Mixed: Story = {
  args: {
    waters: ['purple', 'yellow', 'cyan'],
    isSelected: false,
    onClick: () => {},
  },
};