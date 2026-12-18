import { useState } from 'react';
import preview from '../../.storybook/preview';
import { expect } from 'storybook/test';
import { Button } from '../components/Button';
import { Navigation } from '../components/Navigation';
import { getTheme, setTheme, type Theme } from './setTheme';

/** Shows setTheme in use: a theme switch next to components that fade their colors. */
function ThemeSwitchDemo() {
  const [theme, setCurrent] = useState<Theme>(() => getTheme());
  const next: Theme = theme === 'light' ? 'dark' : 'light';
  return (
    <div className="flex flex-col gap-5">
      <Navigation
        links={[
          { label: 'Classes', href: '#classes', current: true },
          { label: 'Equipment', href: '#equipment' },
          { label: 'Membership', href: '#membership' },
        ]}
        account={{ initials: 'NP', name: 'Nicholette Prill' }}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="secondary"
          onClick={() => {
            setTheme(next);
            setCurrent(next);
          }}
        >
          {next === 'dark' ? 'Switch to dark' : 'Switch to light'}
        </Button>
        <Button>Book a class</Button>
      </div>
    </div>
  );
}

const meta = preview.meta({
  component: ThemeSwitchDemo,
  tags: ['autodocs', 'ai-generated'],
});

/** Colors right after the switch must already be the final ones: no light/dark mix. */
async function expectSettledColors(link: HTMLElement) {
  const bar = link.closest('nav')?.firstElementChild as HTMLElement;
  const now = { text: getComputedStyle(link).color, bar: getComputedStyle(bar).backgroundColor };
  // Longer than the 150ms color fade the components use.
  await new Promise((resolve) => setTimeout(resolve, 300));
  await expect(getComputedStyle(link).color).toBe(now.text);
  await expect(getComputedStyle(bar).backgroundColor).toBe(now.bar);
}

export const LightToDark = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Switch to dark' }));
    await expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    await expectSettledColors(canvas.getByRole('link', { name: 'Equipment' }));
    await expect(canvas.getByRole('button', { name: 'Switch to light' })).toBeInTheDocument();
  },
});

export const DarkToLight = meta.story({
  globals: { theme: 'dark' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Switch to light' }));
    await expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    await expectSettledColors(canvas.getByRole('link', { name: 'Equipment' }));
  },
});
