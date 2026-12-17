import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { PlusIcon, StarIcon, CloseIcon } from '../../icons';
import { Button } from './Button';

const meta = preview.meta({
  component: Button,
  tags: ['autodocs', 'ai-generated'],
  args: { onClick: fn(), children: 'Book class' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
});

export const Primary = meta.story({
  args: { variant: 'primary' },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Book class' });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});

// Proves the Harborlight tokens and Tailwind loaded: primary uses bg-action-primary-bg (#1F5FA8).
export const CssCheck = meta.story({
  args: { variant: 'primary', children: 'Submit' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Submit' });
    await expect(getComputedStyle(button).backgroundColor).toBe('rgb(31, 95, 168)');
    await expect(getComputedStyle(button).borderRadius).toBe('9999px');
  },
});

export const Secondary = meta.story({
  args: { variant: 'secondary', children: 'View details' },
});

export const Tertiary = meta.story({
  args: { variant: 'tertiary', children: 'Learn more' },
});

export const Danger = meta.story({
  args: { variant: 'danger', children: 'Cancel booking' },
});

export const Sizes = meta.story({
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
    </div>
  ),
});

export const IconAndText = meta.story({
  name: 'Icon + Text',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Button key={size} {...args} variant="secondary" size={size} iconStart={<PlusIcon />}>
          Add to calendar
        </Button>
      ))}
    </div>
  ),
});

export const IconOnly = meta.story({
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={args.onClick} iconOnly variant="primary" icon={<PlusIcon />} aria-label="Add booking" />
      <Button onClick={args.onClick} iconOnly variant="secondary" icon={<StarIcon />} aria-label="Save to favorites" />
      <Button onClick={args.onClick} iconOnly variant="tertiary" icon={<CloseIcon />} aria-label="Close" />
      <Button onClick={args.onClick} iconOnly variant="secondary" size="sm" icon={<StarIcon />} aria-label="Save to favorites, small" />
      <Button onClick={args.onClick} iconOnly variant="secondary" size="lg" icon={<StarIcon />} aria-label="Save to favorites, large" />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});

export const Disabled = meta.story({
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} variant="primary" disabled>Book class</Button>
      <Button {...args} variant="secondary" disabled>Details</Button>
      <Button {...args} variant="tertiary" disabled>Read more</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    for (const button of canvas.getAllByRole('button')) {
      await expect(button).toBeDisabled();
    }
  },
});

export const Loading = meta.story({
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} variant="primary" loading>Booking…</Button>
      <Button {...args} variant="secondary" loading>Booking…</Button>
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const [first] = canvas.getAllByRole('button', { name: 'Booking…' });
    await expect(first).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(first);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});

export const KeyboardFocus = meta.story({
  args: { variant: 'primary' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Book class' })).toHaveFocus();
  },
});

export const LongLabel = meta.story({
  args: { variant: 'secondary', children: 'Add Introduction to Woodworking to calendar' },
});

export const FullWidth = meta.story({
  args: { variant: 'primary', fullWidth: true },
});

export const Dark = meta.story({
  globals: { theme: 'dark' },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} variant="primary">Book class</Button>
      <Button {...args} variant="secondary">View details</Button>
      <Button {...args} variant="tertiary">Learn more</Button>
      <Button {...args} variant="danger">Cancel booking</Button>
      <Button onClick={args.onClick} iconOnly variant="secondary" icon={<StarIcon />} aria-label="Save to favorites" />
    </div>
  ),
});
