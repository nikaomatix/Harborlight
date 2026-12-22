import { useState } from 'react';
import preview from '../../.storybook/preview';
import { expect } from 'storybook/test';
import { Button } from '../components/Button';
import { MoonIcon, SunIcon } from '../icons';
import { Navigation } from '../components/Navigation';
import { getTheme, setTheme, type Theme } from './setTheme';

/**
 * Shows setTheme in use: an icon-only theme switch next to components that fade their colors.
 * The icon shows the theme the button switches to: a moon in light, a sun in dark.
 */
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
          iconOnly
          icon={next === 'dark' ? <MoonIcon /> : <SunIcon />}
          aria-label={next === 'dark' ? 'Switch to dark theme' : 'Switch to light theme'}
          onClick={() => {
            setTheme(next);
            setCurrent(next);
          }}
        />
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

/** In light, the switch shows a moon. After switching, the page is dark and shows a sun. */
export const LightToDark = meta.story({
  play: async ({ canvas, userEvent }) => {
    const toDark = canvas.getByRole('button', { name: 'Switch to dark theme' });
    await expect(toDark).not.toHaveTextContent(/./);
    await userEvent.click(toDark);
    await expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    await expectSettledColors(canvas.getByRole('link', { name: 'Equipment' }));
    const toLight = canvas.getByRole('button', { name: 'Switch to light theme' });
    await expect(toLight.querySelector('svg circle')).not.toBeNull();
  },
});

/** In dark, the switch shows a sun. After switching, the page is light and shows a moon. */
export const DarkToLight = meta.story({
  globals: { theme: 'dark' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Switch to light theme' }));
    await expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    await expectSettledColors(canvas.getByRole('link', { name: 'Equipment' }));
    const toDark = canvas.getByRole('button', { name: 'Switch to dark theme' });
    await expect(toDark.querySelector('svg circle')).toBeNull();
  },
});

/** Before any click: light shows the moon. */
export const Light = meta.story({});

/** Before any click: dark shows the sun. */
export const Dark = meta.story({
  globals: { theme: 'dark' },
});
