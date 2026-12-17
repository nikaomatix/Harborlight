import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonThemes, { withThemeByDataAttribute } from '@storybook/addon-themes';
import '../src/styles/theme.css';

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  initialGlobals: { backgrounds: { value: 'canvas' } },
  decorators: [
    // Sets data-theme on <html>, which switches tokens.css between light and dark.
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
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
