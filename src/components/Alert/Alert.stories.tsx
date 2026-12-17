import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Alert } from './Alert';

const meta = preview.meta({
  component: Alert,
  tags: ['autodocs', 'ai-generated'],
  args: { onDismiss: fn() },
});

export const Info = meta.story({
  args: {
    variant: 'info',
    title: 'Waitlist opens Friday at 9 am',
    children: 'We can email you when a spot opens in Introduction to Woodworking.',
    action: { label: 'Send email', onClick: fn() },
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('status')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Send email' }));
    await expect(args.action?.onClick).toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('button', { name: 'Dismiss' }));
    await expect(args.onDismiss).toHaveBeenCalled();
  },
});

export const Success = meta.story({
  args: {
    variant: 'success',
    title: 'Booking confirmed',
    children: 'Saturday, 9:00 am at Harbor Street Makerspace.',
    action: { label: 'Add to calendar', onClick: fn() },
  },
});

export const Warning = meta.story({
  args: {
    variant: 'warning',
    title: 'Only 2 spots left',
    children: 'Finish booking in the next 10 minutes to hold your spot.',
    action: { label: 'Reserve now', onClick: fn() },
  },
});

export const Danger = meta.story({
  args: {
    variant: 'danger',
    title: 'Laser cutter unavailable',
    children: "It's out for maintenance until Monday. Choose another time or machine.",
    action: { label: 'See other times', onClick: fn() },
  },
  play: async ({ canvas }) => {
    // Danger alerts are announced urgently.
    await expect(canvas.getByRole('alert')).toBeInTheDocument();
  },
});

export const TitleOnly = meta.story({
  args: { variant: 'success', title: 'Booking saved', onDismiss: undefined },
});

function DismissDemo() {
  const [shown, setShown] = useState(true);
  return shown ? (
    <Alert variant="info" title="Waitlist opens Friday at 9 am" onDismiss={() => setShown(false)}>
      We can email you when a spot opens.
    </Alert>
  ) : (
    <button type="button" onClick={() => setShown(true)} className="text-text-link underline">
      Show dismissed alert
    </button>
  );
}

export const Dismissible = meta.story({
  render: () => <DismissDemo />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Dismiss' }));
    await expect(canvas.queryByRole('status')).toBeNull();
  },
});

export const Dark = meta.story({
  globals: { theme: 'dark' },
  render: () => (
    <div className="flex flex-col gap-3">
      <Alert variant="info" title="Waitlist opens Friday at 9 am" onDismiss={() => {}} action={{ label: 'Send email', onClick: () => {} }}>
        We can email you when a spot opens in Introduction to Woodworking.
      </Alert>
      <Alert variant="success" title="Booking confirmed" onDismiss={() => {}}>Saturday, 9:00 am at Harbor Street Makerspace.</Alert>
      <Alert variant="warning" title="Only 2 spots left" onDismiss={() => {}}>Finish booking in the next 10 minutes to hold your spot.</Alert>
      <Alert variant="danger" title="Laser cutter unavailable" onDismiss={() => {}}>It's out for maintenance until Monday.</Alert>
    </div>
  ),
});
