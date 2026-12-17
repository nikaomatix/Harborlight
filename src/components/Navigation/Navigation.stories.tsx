import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Navigation } from './Navigation';

const meta = preview.meta({
  component: Navigation,
  tags: ['autodocs', 'ai-generated'],
  parameters: { layout: 'fullscreen' },
  args: {
    links: [
      { label: 'Classes', href: '#classes', current: true },
      { label: 'Equipment', href: '#equipment' },
      { label: 'Membership', href: '#membership' },
      { label: 'My bookings', href: '#bookings' },
    ],
    account: { initials: 'NP', name: 'Nicholette Prill' },
  },
});

export const Desktop = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    await expect(canvas.getByRole('link', { name: 'Classes' })).toHaveAttribute('aria-current', 'page');
    await expect(canvas.getByRole('img', { name: 'Account: Nicholette Prill' })).toBeVisible();
    // The menu button is hidden at desktop widths, so it is not in the accessibility tree.
    await expect(canvas.queryByRole('button', { name: 'Menu' })).toBeNull();
  },
});

export const Mobile = meta.story({
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
  play: async ({ canvas, userEvent }) => {
    const menu = canvas.getByRole('button', { name: 'Menu' });
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(menu);
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('link', { name: 'Account' })).toBeVisible();
  },
});

export const MobileMenuOpen = meta.story({
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
  args: { defaultMenuOpen: true },
});

export const DesktopDark = meta.story({
  globals: { theme: 'dark' },
});

export const MobileDark = meta.story({
  globals: { theme: 'dark' },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
  args: { defaultMenuOpen: true },
});
