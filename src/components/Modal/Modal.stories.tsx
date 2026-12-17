import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import { Button } from '../Button';
import { Modal, type ModalSize } from './Modal';

function CancelBookingDemo({ size = 'md', onConfirm = () => {}, startOpen = false }: { size?: ModalSize; onConfirm?: () => void; startOpen?: boolean }) {
  const [open, setOpen] = useState(startOpen);
  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>Cancel booking</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Cancel this booking?"
        size={size}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Keep booking</Button>
            <Button variant="danger" onClick={() => { onConfirm(); setOpen(false); }}>Cancel booking</Button>
          </>
        }
      >
        <p className="m-0">
          Introduction to Woodworking, Saturday at 9:00 am. You'll get a full refund because it's more than 48 hours away.
        </p>
      </Modal>
    </>
  );
}

const meta = preview.meta({
  component: Modal,
  tags: ['autodocs', 'ai-generated'],
  args: { open: false, onClose: fn(), title: 'Cancel this booking?' },
  render: () => <CancelBookingDemo />,
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const opener = canvas.getByRole('button', { name: 'Cancel booking' });
    await userEvent.click(opener);
    const dialog = await canvas.findByRole('dialog', { name: 'Cancel this booking?' });
    await expect(dialog).toBeVisible();
    // Escape closes it and focus goes back to the button that opened it.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    await expect(opener).toHaveFocus();
  },
});

export const CloseButton = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel booking' }));
    await userEvent.click(await canvas.findByRole('button', { name: 'Close' }));
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
  },
});

const confirm = fn();
export const Confirm = meta.story({
  render: () => <CancelBookingDemo onConfirm={confirm} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel booking' }));
    const dialog = await canvas.findByRole('dialog');
    const buttons = dialog.querySelectorAll('button');
    await userEvent.click(buttons[buttons.length - 1]);
    await expect(confirm).toHaveBeenCalled();
  },
});

export const Open = meta.story({
  render: () => <CancelBookingDemo startOpen />,
});

export const Small = meta.story({
  render: () => <CancelBookingDemo size="sm" startOpen />,
});

export const Large = meta.story({
  render: () => <CancelBookingDemo size="lg" startOpen />,
});

export const Dark = meta.story({
  globals: { theme: 'dark' },
  render: () => <CancelBookingDemo startOpen />,
});
