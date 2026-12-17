import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Card, HighlightCard, PromoCard } from './Card';

const meta = preview.meta({
  component: Card,
  tags: ['autodocs', 'ai-generated'],
  args: {
    title: 'Introduction to Woodworking',
    details: 'Sat 9:00 am · 3 hours · Beginner',
    price: '$40',
  },
  // Single cards show at a typical grid-column width.
  decorators: [(Story, { name }) => <div className={name === 'Grid' || name === 'Dark' ? undefined : 'max-w-xs'}><Story /></div>],
});

const WorkshopPicture = () => (
  <svg viewBox="0 0 320 140" role="img" aria-label="Workbench with hand tools">
    <rect width="320" height="140" fill="var(--hl-bg-subtle)" />
    <rect x="30" y="86" width="260" height="14" rx="2" fill="var(--hl-text-secondary)" />
    <rect x="48" y="100" width="10" height="30" fill="var(--hl-text-secondary)" />
    <rect x="262" y="100" width="10" height="30" fill="var(--hl-text-secondary)" />
    <rect x="80" y="54" width="70" height="10" rx="2" fill="var(--hl-action-primary-bg)" />
    <rect x="180" y="40" width="12" height="46" rx="2" fill="var(--hl-accent-bg)" />
  </svg>
);

export const Default = meta.story({
  args: {
    media: <WorkshopPicture />,
    badge: <Badge variant="warning">2 left</Badge>,
    action: <Button variant="secondary" size="sm">Book</Button>,
  },
});

export const Elevated = meta.story({
  args: {
    variant: 'elevated',
    title: 'Laser Cutter Basics',
    details: 'Sun 2:00 pm · 2 hours',
    price: '$55',
    badge: <Badge variant="info">Waitlist</Badge>,
    action: <Button variant="secondary" size="sm">Join waitlist</Button>,
  },
});

export const Interactive = meta.story({
  args: {
    variant: 'interactive',
    href: '#woodworking',
    media: <WorkshopPicture />,
    badge: <Badge variant="success">Booked</Badge>,
  },
  play: async ({ canvas, userEvent }) => {
    // The whole card is one link, named by the title. No nested buttons.
    const link = canvas.getByRole('link', { name: 'Introduction to Woodworking' });
    await expect(canvas.queryByRole('button')).toBeNull();
    await userEvent.tab();
    await expect(link).toHaveFocus();
  },
});

export const Highlight = meta.story({
  render: () => (
    <HighlightCard label="Woodshop · Beginner" number="92%">
      of members finish their first project in one session.
    </HighlightCard>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('92%')).toBeVisible();
    await expect(canvas.queryByRole('link')).toBeNull();
  },
});

// Promotion pictures usually have their words baked in, so the story uses an image file, as a real one would.
const openHousePicture =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 260"><rect width="320" height="260" fill="#1F5FA8"/>' +
      '<circle cx="256" cy="64" r="36" fill="#F2B84B"/>' +
      '<text x="24" y="150" font-family="Space Grotesk, sans-serif" font-size="34" font-weight="700" fill="#FFFFFF">Open House</text>' +
      '<text x="24" y="184" font-family="Inter, sans-serif" font-size="16" fill="#D8E6F8">Saturday June 14 · Free tours</text></svg>',
  );

export const Promo = meta.story({
  render: () => (
    <PromoCard
      href="#open-house"
      label="Open House, Saturday June 14. Free tours of every shop. Learn more."
    >
      <img src={openHousePicture} alt="" />
    </PromoCard>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /Open House, Saturday June 14/ })).toBeInTheDocument();
  },
});

export const LongTitle = meta.story({
  args: {
    title: 'Advanced Furniture Joinery: Dovetails, Mortise and Tenon, and Finishing',
    details: 'Four Saturdays · 9:00 am · Intermediate',
    price: '$180',
    action: <Button variant="secondary" size="sm">Book</Button>,
  },
});

export const Grid = meta.story({
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <Card title="Introduction to Woodworking" details="Sat 9:00 am · 3 hours" price="$40" badge={<Badge variant="warning">2 left</Badge>} action={<Button variant="secondary" size="sm">Book</Button>} />
      <Card variant="elevated" title="Laser Cutter Basics" details="Sun 2:00 pm · 2 hours" price="$55" action={<Button variant="secondary" size="sm">Book</Button>} />
      <HighlightCard label="Woodshop · Beginner" number="92%">of members finish their first project in one session.</HighlightCard>
    </div>
  ),
});

export const Dark = meta.story({
  globals: { theme: 'dark' },
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <Card title="Introduction to Woodworking" details="Sat 9:00 am · 3 hours" price="$40" badge={<Badge variant="warning">2 left</Badge>} action={<Button variant="secondary" size="sm">Book</Button>} />
      <Card variant="interactive" href="#laser" title="Laser Cutter Basics" details="Sun 2:00 pm · 2 hours" price="$55" />
      <HighlightCard label="Woodshop · Beginner" number="92%">of members finish their first project in one session.</HighlightCard>
    </div>
  ),
});
