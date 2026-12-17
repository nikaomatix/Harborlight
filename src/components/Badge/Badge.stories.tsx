import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Badge } from './Badge';

const meta = preview.meta({
  component: Badge,
  tags: ['autodocs', 'ai-generated'],
  args: { variant: 'info', children: 'Waitlist' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['neutral', 'info', 'success', 'warning', 'danger', 'featured'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
});

const all = [
  { variant: 'neutral', label: 'Beginner' },
  { variant: 'info', label: 'Waitlist' },
  { variant: 'success', label: 'Booked' },
  { variant: 'warning', label: '2 left' },
  { variant: 'danger', label: 'Full' },
  { variant: 'featured', label: 'Featured' },
] as const;

export const Info = meta.story({
  play: async ({ canvas }) => {
    const badge = canvas.getByText('Waitlist');
    // Status badges pair the text with an icon, so color is never the only signal.
    await expect(badge.querySelector('svg')).not.toBeNull();
  },
});

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      {all.map((b) => (
        <Badge key={b.variant} variant={b.variant}>{b.label}</Badge>
      ))}
    </div>
  ),
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} className="flex flex-wrap items-center gap-2">
          {all.map((b) => (
            <Badge key={b.variant} variant={b.variant} size={size}>{b.label}</Badge>
          ))}
        </div>
      ))}
    </div>
  ),
});

export const Featured = meta.story({
  args: { variant: 'featured', children: 'Featured' },
});

export const Dark = meta.story({
  globals: { theme: 'dark' },
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      {all.map((b) => (
        <Badge key={b.variant} variant={b.variant}>{b.label}</Badge>
      ))}
    </div>
  ),
});
