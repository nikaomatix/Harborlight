import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { expect, waitFor } from 'storybook/test';
import { Checkbox } from './Checkbox';

const meta = preview.meta({
  component: Checkbox,
  tags: ['autodocs', 'ai-generated'],
  args: { label: 'Hearing protection' },
});

export const Unchecked = meta.story({
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole('checkbox', { name: 'Hearing protection' });
    await userEvent.click(canvas.getByText('Hearing protection'));
    await expect(box).toBeChecked();
  },
});

export const Checked = meta.story({
  args: { label: 'Safety glasses', defaultChecked: true },
});

export const Indeterminate = meta.story({
  args: { label: 'Select all', indeterminate: true },
  play: async ({ canvas }) => {
    const box = canvas.getByRole('checkbox', { name: 'Select all' }) as HTMLInputElement;
    await waitFor(() => expect(box.indeterminate).toBe(true));
    // It is neither checked nor unchecked: screen readers announce "mixed".
    await expect(box).toBePartiallyChecked();
  },
});

export const WithDescription = meta.story({
  args: { label: 'Locker for the day', description: '$4' },
});

export const Disabled = meta.story({
  args: { label: 'Sold out add-on', disabled: true },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: { label: 'I agree to the shop safety rules', error: 'Agree to the safety rules to book.' },
  play: async ({ canvas }) => {
    const box = canvas.getByRole('checkbox', { name: 'I agree to the shop safety rules' });
    await expect(box).toHaveAttribute('aria-invalid', 'true');
    await expect(box).toHaveAccessibleDescription('Agree to the safety rules to book.');
  },
});

const addons = [
  { id: 'glasses', label: 'Safety glasses', description: 'Included with every booking' },
  { id: 'hearing', label: 'Hearing protection', description: 'Recommended for the woodshop' },
  { id: 'locker', label: 'Locker for the day', description: '$4' },
];

function AddOnGroup() {
  const [checked, setChecked] = useState<Record<string, boolean>>({ glasses: true });
  const count = addons.filter((a) => checked[a.id]).length;
  const all = count === addons.length;
  return (
    <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
      <legend className="mb-3 p-0 text-label font-semibold">Equipment add-ons</legend>
      <Checkbox
        label="Select all"
        checked={all}
        indeterminate={count > 0 && !all}
        onChange={() => setChecked(all ? {} : Object.fromEntries(addons.map((a) => [a.id, true])))}
      />
      <div className="flex flex-col gap-3 pl-8.5">
        {addons.map((a) => (
          <Checkbox
            key={a.id}
            label={a.label}
            description={a.description}
            checked={Boolean(checked[a.id])}
            onChange={(e) => setChecked((c) => ({ ...c, [a.id]: e.target.checked }))}
          />
        ))}
      </div>
    </fieldset>
  );
}

export const Group = meta.story({
  render: () => <AddOnGroup />,
  play: async ({ canvas, userEvent }) => {
    const selectAll = canvas.getByRole('checkbox', { name: 'Select all' }) as HTMLInputElement;
    await waitFor(() => expect(selectAll.indeterminate).toBe(true));
    await userEvent.click(selectAll);
    await expect(canvas.getByRole('checkbox', { name: /Locker for the day/ })).toBeChecked();
    await waitFor(() => expect(selectAll.indeterminate).toBe(false));
    await expect(selectAll).toBeChecked();
  },
});

export const Dark = meta.story({
  globals: { theme: 'dark' },
  render: () => (
    <div className="flex flex-col gap-3.5">
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Indeterminate" indeterminate />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="I agree to the shop safety rules" error="Agree to the safety rules to book." />
    </div>
  ),
});
