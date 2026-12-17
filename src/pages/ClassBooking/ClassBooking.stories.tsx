import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { ClassBooking } from './ClassBooking';

const meta = preview.meta({
  component: ClassBooking,
  tags: ['autodocs', 'ai-generated'],
  args: { onBook: fn() },
  parameters: { layout: 'fullscreen' },
});

export const Default = meta.story({});

export const Dark = meta.story({
  globals: { theme: 'dark' },
});

/** Choose a time slot and an add-on, then book. */
export const Booked = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Time slot/ }));
    await userEvent.click(canvas.getByRole('option', { name: /Sun 10:00 am/ }));
    await userEvent.click(canvas.getByRole('checkbox', { name: /Shop apron/ }));
    await expect(canvas.getByRole('checkbox', { name: /Shop apron/ })).toBeChecked();

    await userEvent.click(canvas.getByRole('button', { name: 'Book class' }));
    await expect(args.onBook).toHaveBeenCalledWith({ slot: 'sun-10', addOns: ['apron'] });
  },
});

export const BookedDark = meta.story({
  ...Booked.input,
  name: 'Booked (dark)',
  globals: { theme: 'dark' },
});

/** Booking without a time slot shows an error on the Select and does not book. */
export const MissingTimeSlot = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Book class' }));
    await expect(canvas.getByText('Choose a time slot to book this class.')).toBeVisible();
    await expect(args.onBook).not.toHaveBeenCalled();
  },
});

export const MissingTimeSlotDark = meta.story({
  ...MissingTimeSlot.input,
  name: 'Missing time slot (dark)',
  globals: { theme: 'dark' },
});
