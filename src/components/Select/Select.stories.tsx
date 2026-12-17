import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Select, type SelectOption } from './Select';

const timeSlots: SelectOption[] = [
  { value: 'sat-9', label: 'Sat 9:00 am', note: '6 spots' },
  { value: 'sat-13', label: 'Sat 1:00 pm', note: '2 spots' },
  { value: 'sat-16', label: 'Sat 4:00 pm', note: 'Full', disabled: true },
  { value: 'sun-10', label: 'Sun 10:00 am', note: '8 spots' },
  { value: 'sun-14', label: 'Sun 2:00 pm', note: '5 spots' },
];

const meta = preview.meta({
  component: Select,
  tags: ['autodocs', 'ai-generated'],
  args: { label: 'Time slot', options: timeSlots, placeholder: 'Choose a time', onChange: fn() },
  decorators: [(Story) => <div className="max-w-sm pb-72"><Story /></div>],
});

export const Default = meta.story({
  args: { helperText: 'Times are shown in your local time zone.' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /Time slot/ });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(canvas.getByRole('option', { name: /Sun 10:00 am/ }));
    await expect(args.onChange).toHaveBeenCalledWith('sun-10');
    await expect(trigger).toHaveTextContent('Sun 10:00 am');
  },
});

export const KeyboardNavigation = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    // Moves past the full 4:00 pm slot, which is disabled.
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    await expect(args.onChange).toHaveBeenCalledWith('sun-10');
    await expect(canvas.getByRole('button', { name: /Time slot/ })).toHaveFocus();
  },
});

export const Open = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Time slot/ }));
    await expect(canvas.getByRole('listbox')).toBeVisible();
  },
});

export const Selected = meta.story({
  args: { defaultValue: 'sat-13' },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    label: 'Location',
    required: true,
    placeholder: 'Choose a location',
    error: 'Choose a location to continue.',
    options: [
      { value: 'harbor', label: 'Harbor Street', note: 'Downtown' },
      { value: 'pier9', label: 'Pier 9 Workshop', note: 'Waterfront' },
    ],
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: /Location/ });
    await expect(trigger).toHaveAttribute('aria-invalid', 'true');
    await expect(trigger).toHaveAccessibleDescription('Choose a location to continue.');
  },
});

function LocationWithValidation() {
  const [value, setValue] = useState<string>();
  return (
    <Select
      label="Location"
      required
      placeholder="Choose a location"
      value={value}
      onChange={setValue}
      error={value ? undefined : 'Choose a location to continue.'}
      options={[
        { value: 'harbor', label: 'Harbor Street', note: 'Downtown' },
        { value: 'pier9', label: 'Pier 9 Workshop', note: 'Waterfront' },
      ]}
    />
  );
}

export const ErrorClearsOnChoice = meta.story({
  render: () => <LocationWithValidation />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Location/ }));
    await userEvent.click(canvas.getByRole('option', { name: /Pier 9 Workshop/ }));
    await expect(canvas.queryByText('Choose a location to continue.')).toBeNull();
  },
});

export const Disabled = meta.story({
  args: { label: 'Instructor', placeholder: 'Assigned after booking', disabled: true },
});

/**
 * Known limitation, shown on purpose: the panel clips its contents, so the open
 * list is cut off at the panel's bottom edge, and the panel scrolls to show the
 * highlighted option, which hides the field and its label. Don't place a Select this way.
 */
export const InsideClippingContainer = meta.story({
  name: 'Inside a clipping container',
  decorators: [
    (Story) => (
      <div className="h-36 overflow-hidden rounded-lg border border-border-default bg-bg-surface p-4">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Time slot/ }));
    const list = canvas.getByRole('listbox');
    const panel = list.closest('.overflow-hidden') as HTMLElement;
    // The list reaches past the panel's bottom edge, so part of it is hidden.
    await expect(list.getBoundingClientRect().bottom).toBeGreaterThan(panel.getBoundingClientRect().bottom);
  },
});

export const Dark = meta.story({
  globals: { theme: 'dark' },
  args: { defaultValue: 'sat-9' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Time slot/ }));
  },
});
