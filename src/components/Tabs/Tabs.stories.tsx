import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Tabs, type TabItem } from './Tabs';

const bookings: TabItem[] = [
  { id: 'upcoming', label: 'Upcoming', count: 3, panel: <p className="m-0">3 upcoming bookings: Woodworking, Laser Cutter Basics, Open Shop.</p> },
  { id: 'waitlist', label: 'Waitlist', count: 1, panel: <p className="m-0">You're #2 on the waitlist for Welding Fundamentals.</p> },
  { id: 'past', label: 'Past', panel: <p className="m-0">12 past bookings since March.</p> },
  { id: 'archived', label: 'Archived', panel: <p className="m-0">No archived bookings.</p> },
];

const meta = preview.meta({
  component: Tabs,
  tags: ['autodocs', 'ai-generated'],
  args: { label: 'My bookings', tabs: bookings, onChange: fn() },
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: /Waitlist/ }));
    await expect(canvas.getByRole('tab', { name: /Waitlist/ })).toHaveAttribute('aria-selected', 'true');
    await expect(args.onChange).toHaveBeenCalledWith('waitlist');
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('#2 on the waitlist');
  },
});

export const ManualActivation = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const upcoming = canvas.getByRole('tab', { name: /Upcoming/ });
    const waitlist = canvas.getByRole('tab', { name: /Waitlist/ });
    await userEvent.tab();
    await expect(upcoming).toHaveFocus();
    // Arrow keys move focus only. The panel changes on Enter or Space.
    await userEvent.keyboard('{ArrowRight}');
    await expect(waitlist).toHaveFocus();
    await expect(upcoming).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Enter}');
    await expect(waitlist).toHaveAttribute('aria-selected', 'true');
    await expect(args.onChange).toHaveBeenCalledWith('waitlist');
    await userEvent.keyboard('{End}');
    await expect(canvas.getByRole('tab', { name: 'Archived' })).toHaveFocus();
    await userEvent.keyboard('{Home}');
    await expect(upcoming).toHaveFocus();
  },
});

export const WithDisabledTab = meta.story({
  args: {
    tabs: [
      ...bookings.slice(0, 3),
      { id: 'invoices', label: 'Invoices', disabled: true, panel: null },
    ],
  },
});

export const ManyTabs = meta.story({
  decorators: [(Story) => <div className="max-w-md"><Story /></div>],
  args: {
    label: 'Shops',
    tabs: ['Woodshop', 'Metal shop', 'Laser lab', 'Textiles', 'Ceramics', '3D printing', 'Electronics'].map((name) => ({
      id: name,
      label: name,
      panel: <p className="m-0">{name} classes and open-shop hours.</p>,
    })),
  },
});

export const Dark = meta.story({
  globals: { theme: 'dark' },
});
