export type Theme = 'light' | 'dark';

const THEMES: readonly Theme[] = ['light', 'dark'];

/** The theme currently set on <html>, or 'light' when none is set. */
export function getTheme(root: HTMLElement = document.documentElement): Theme {
  const value = root.getAttribute('data-theme');
  return THEMES.includes(value as Theme) ? (value as Theme) : 'light';
}

/**
 * Switches Harborlight between light and dark.
 *
 * Always switch themes with this function, not by setting `data-theme` yourself.
 * Components fade their colors on hover and focus (150ms). If those fades also ran
 * during a theme switch, the page would briefly mix light and dark colors: dark text
 * on a light background, or the reverse, which fails WCAG contrast while it lasts.
 * setTheme pauses all transitions, swaps the theme, lets the browser apply the new
 * colors, then turns transitions back on. Hover and focus fades are unaffected.
 */
export function setTheme(theme: Theme, root: HTMLElement = document.documentElement): void {
  if (root.getAttribute('data-theme') === theme) return;

  const pause = document.createElement('style');
  pause.setAttribute('data-hl-theme-switch', '');
  pause.textContent = '*,*::before,*::after{transition:none !important}';
  document.head.appendChild(pause);

  root.setAttribute('data-theme', theme);

  // Reading a computed style makes the browser apply the new colors now,
  // while transitions are still paused.
  void window.getComputedStyle(root).color;

  // Remove the pause after the next frame has been drawn with the new colors.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => pause.remove());
  });
}
