import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonThemes, { DecoratorHelpers } from '@storybook/addon-themes';
import { setTheme, type Theme } from '../src/theme';
import '../src/styles/theme.css';

const { initializeThemeState, pluckThemeFromContext } = DecoratorHelpers;
// Adds the light/dark switch to the toolbar.
initializeThemeState(['light', 'dark'], 'light');

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  initialGlobals: { backgrounds: { value: 'canvas' } },
  decorators: [
    // Switches the theme with the library's setTheme, the way apps do: it sets
    // data-theme on <html> with transitions paused, so colors never mix mid-switch.
    (Story, context) => {
      const theme = (pluckThemeFromContext(context) || 'light') as Theme;
      setTheme(theme);
      return <Story />;
    },
  ],
  parameters: {
    layout: 'padded',
    backgrounds: {
      options: {
        canvas: { name: 'bg-canvas', value: 'var(--hl-bg-canvas)' },
        surface: { name: 'bg-surface', value: 'var(--hl-bg-surface)' },
        subtle: { name: 'bg-subtle', value: 'var(--hl-bg-subtle)' },
        inverse: { name: 'bg-inverse', value: 'var(--hl-bg-inverse)' },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // Fail story tests on accessibility violations (WCAG 2.2 AA).
      test: 'error',
    },
  },
});
