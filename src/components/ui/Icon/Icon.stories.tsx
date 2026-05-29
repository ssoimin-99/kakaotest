import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { Icon } from './Icon';
import type { IconName } from './Icon';

const meta = {
  title: 'UI/Icon',
  component: Icon,
  tags: ['autodocs'],
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6348',
    },
  },
  argTypes: {
    name: {
      control: 'select',
      options: [
        'star',
        'bell',
        'id-card',
        'more',
        'home',
        'benefit',
        'invest',
        'hamburger',
        'kakaobank-ai',
      ] satisfies IconName[],
    },
    size: { control: { type: 'number', min: 12, max: 48, step: 4 } },
    state: {
      control: 'select',
      options: ['default', 'active', 'color'],
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── 개별 아이콘 Stories ───────────────────────────────────────────────────

export const Star: Story = {
  args: { name: 'star', size: 24 },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6349',
    },
  },
};

export const Bell: Story = {
  args: { name: 'bell', size: 32 },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6351',
    },
  },
};

export const IdCard: Story = {
  args: { name: 'id-card', size: 20 },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6356',
    },
  },
};

export const More: Story = {
  args: { name: 'more', size: 20 },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6362',
    },
  },
};

export const HomeDefault: Story = {
  name: 'Home / default',
  args: { name: 'home', size: 24, state: 'default' },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6364',
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const svg = canvas.getByRole('img', { hidden: true });
    await expect(svg).toBeTruthy();
  },
};

export const HomeActive: Story = {
  name: 'Home / active',
  args: { name: 'home', size: 24, state: 'active' },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6364',
    },
  },
};

export const BenefitDefault: Story = {
  name: 'Benefit / default',
  args: { name: 'benefit', size: 24, state: 'default' },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6369',
    },
  },
};

export const BenefitActive: Story = {
  name: 'Benefit / active',
  args: { name: 'benefit', size: 24, state: 'active' },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6369',
    },
  },
};

export const InvestDefault: Story = {
  name: 'Invest / default',
  args: { name: 'invest', size: 24, state: 'default' },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6382',
    },
  },
};

export const InvestActive: Story = {
  name: 'Invest / active',
  args: { name: 'invest', size: 24, state: 'active' },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6382',
    },
  },
};

export const HamburgerDefault: Story = {
  name: 'Hamburger / default',
  args: { name: 'hamburger', size: 24, state: 'default' },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6395',
    },
  },
};

export const HamburgerActive: Story = {
  name: 'Hamburger / active',
  args: { name: 'hamburger', size: 24, state: 'active' },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6395',
    },
  },
};

export const KakaobankAiDefault: Story = {
  name: 'KakaobankAI / default',
  args: { name: 'kakaobank-ai', size: 24, state: 'default' },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6400',
    },
  },
};

export const KakaobankAiActive: Story = {
  name: 'KakaobankAI / active',
  args: { name: 'kakaobank-ai', size: 24, state: 'active' },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6400',
    },
  },
};

export const KakaobankAiColor: Story = {
  name: 'KakaobankAI / color',
  args: { name: 'kakaobank-ai', size: 24, state: 'color' },
  parameters: {
    design: {
      url: 'https://www.figma.com/design/gqQpekxxT8ZmY1n094FeSU/AI%EC%9B%8C%ED%81%AC%EC%88%8D--Copy-?node-id=1-6400',
    },
  },
};

// ─── 전체 갤러리 ───────────────────────────────────────────────────────────

export const AllIcons: Story = {
  name: 'All Icons (Gallery)',
  args: { name: 'home', size: 24 },
  render: () => (
    <div
      style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-7)', alignItems: 'center' }}
    >
      {(
        [
          'star',
          'bell',
          'id-card',
          'more',
          'home',
          'benefit',
          'invest',
          'hamburger',
          'kakaobank-ai',
        ] as IconName[]
      ).map((name) => (
        <div
          key={name}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--spacing-2)',
          }}
        >
          <Icon name={name} size={24} aria-label={name} />
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>
            {name}
          </span>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const icons = canvas.getAllByRole('img');
    await expect(icons).toHaveLength(9);
  },
};
