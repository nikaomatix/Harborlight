import { useState } from 'react';
import preview from '../../.storybook/preview';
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

/** Before any click: light shows the moon. */
export const Light = meta.story({});

/** Before any click: dark shows the sun. */
export const Dark = meta.story({
  globals: { theme: 'dark' },
});
