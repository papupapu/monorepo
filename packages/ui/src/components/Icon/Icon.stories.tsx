import type { Meta, StoryObj } from '@storybook/react';
import { Icon } from './Icon';
import { Circle } from './icons/Circle';
import type { SvgIconComponent } from './types';

const meta: Meta<typeof Icon> = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Icon>;

const allIcons: Record<string, SvgIconComponent> = {
  Circle,
};

export const AllIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', padding: '16px' }}>
      {Object.entries(allIcons).map(([name, component]) => (
        <div
          key={name}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}
        >
          <Icon name={component} size="md" />
          <span style={{ fontSize: '12px' }}>{name}</span>
        </div>
      ))}
    </div>
  ),
};

export const Playground: Story = {
  args: {
    name: Circle,
    size: 'md',
    stroke: false,
  },
  argTypes: {
    name: {
      control: 'select',
      options: Object.keys(allIcons),
      mapping: allIcons,
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};
