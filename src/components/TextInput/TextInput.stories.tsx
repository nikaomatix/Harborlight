import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { TextInput } from './TextInput';

const meta = preview.meta({
  component: TextInput,
  tags: ['autodocs', 'ai-generated'],
  args: { label: 'Full name', placeholder: 'Jordan Lee' },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
});

export const Default = meta.story({
  args: { helperText: 'As it appears on your member card.' },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Full name');
    await userEvent.type(input, 'Nicholette Prill');
    await expect(input).toHaveValue('Nicholette Prill');
    await expect(input).toHaveAccessibleDescription('As it appears on your member card.');
  },
});

export const Required = meta.story({
  args: { label: 'Email', type: 'email', placeholder: 'name@example.com', required: true },
});

export const Filled = meta.story({
  args: { label: 'Member number', defaultValue: 'HL-20418' },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: { label: 'Phone', defaultValue: '555-01', required: true, error: 'Enter a 10-digit phone number.' },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: /Phone/ });
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription('Enter a 10-digit phone number.');
  },
});

export const Disabled = meta.story({
  args: { label: 'Promo code', placeholder: 'Not available', disabled: true },
});

export const ReadOnly = meta.story({
  args: { label: 'Location', defaultValue: 'Harbor Street Makerspace', readOnly: true },
});

export const Dark = meta.story({
  globals: { theme: 'dark' },
  render: () => (
    <div className="flex flex-col gap-5">
      <TextInput label="Full name" placeholder="Jordan Lee" helperText="Default" />
      <TextInput label="Phone" defaultValue="555-01" required error="Enter a 10-digit phone number." />
      <TextInput label="Promo code" placeholder="Not available" disabled />
    </div>
  ),
});
