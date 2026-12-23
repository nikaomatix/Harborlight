# Harborlight design system

React components, design tokens and Storybook for **Harborlight**, a fictional community workshop booking platform. Storybook runs an MCP server so AI agents such as Claude can read the components, write stories and run tests.

**Status: complete.** All 10 core components are built, reviewed and on `main`, with tokens, the Tailwind setup, Storybook (with MCP, accessibility and test addons), a theme-switching helper and a class booking page built from the components. All 83 story tests pass, including the accessibility checks. New work goes on feature branches and is reviewed as pull requests.

## Stack

| Part | Tool |
| --- | --- |
| Components | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 4, driven by plain CSS variables |
| Workbench | Storybook 11 with `@storybook/addon-mcp`, `addon-a11y`, `addon-vitest`, `addon-docs`, `addon-themes` |
| Tests | Vitest browser mode (Playwright, Chromium), with WCAG 2.2 AA checks on every story |

## Get started

You need Node.js 20.19 or later.

```sh
npm install
npx playwright install chromium   # one time, for the story tests
npm run storybook                 # opens http://localhost:6006
```

Other scripts:

| Script | What it does |
| --- | --- |
| `npm test` | Runs every story as a test, including accessibility checks |
| `npm run typecheck` | Type-checks the project |
| `npm run build-storybook` | Builds a static Storybook into `storybook-static/` |
| `npm run dev` | A small playground page (Storybook is the main workbench) |

## Connect Claude through Storybook MCP

While `npm run storybook` is running, the MCP server is at `http://localhost:6006/mcp`. It gives agents these tools: `docs-list`, `docs-show`, `docs-show-story`, `stories-find-by-component`, `stories-preview`, `stories-changed`, `test-run` and `review-create`.

**Claude Code:** this repo includes `.mcp.json`, which registers the server as `storybook`. Open Claude Code in the repo folder, approve the project server when asked, and check it with `/mcp`. To add it by hand instead:

```sh
claude mcp add --transport http storybook http://localhost:6006/mcp
```

**Agent rules:** `AGENTS.md` holds the design system rules, boundaries and checkpoints. `CLAUDE.md` imports it, so Claude Code reads the same rules. The Storybook section at the end of `AGENTS.md` and the skills in `.claude/skills` and `.agents/skills` were added by Storybook; `npx storybook` keeps them current on upgrade.

## How the tokens work

```
src/styles/tokens.css   CSS variables (--hl-*): light values on :root, dark values on [data-theme="dark"]
src/styles/theme.css    Tailwind entry: maps each variable to a utility and switches off Tailwind's defaults
```

- Components use only the generated utilities, for example `bg-action-primary-bg`, `text-text-secondary`, `border-border-strong`, `shadow-focus-gap`.
- Tailwind's default colors, fonts, radii and shadows are set to `initial`, so classes like `bg-blue-600` don't exist. Arbitrary values (`bg-[#1F5FA8]`) are banned by the agent rules.
- Dark mode: the dark values apply under `data-theme="dark"`, and the `dark:` variant follows the same attribute. Switch themes with `setTheme` (see [Switching themes](#switching-themes)), not by setting the attribute yourself. In Storybook, use the theme switcher in the toolbar, which uses `setTheme`; the **Backgrounds** menu offers the canvas, surface, subtle and inverse token colors.
- Fonts: Inter (`font-sans`) and Space Grotesk (`font-display`), loaded from Google Fonts in `.storybook/preview-head.html`.

## Switching themes

Light is the default. Switch with the package's helper, never by setting `data-theme` yourself:

```ts
import { getTheme, setTheme } from 'harborlight-design-system';

setTheme(getTheme() === 'light' ? 'dark' : 'light');
```

`setTheme` pauses CSS transitions while the theme changes. Without that, components that fade their colors (buttons, links, fields) would briefly show light text on a dark background, or the reverse, and fail contrast checks. Storybook's theme switch uses the same helper.

## Components

| # | Component | Status |
| --- | --- | --- |
| 1 | Button | Done: primary, secondary, tertiary, danger; sm, md, lg; icon + text; icon only; disabled; loading |
| 2 | Badge | Done: neutral, info, success, warning, danger, featured; sm, md, lg; status icons |
| 3 | Text input | Done: helper text, required, error, disabled, read-only |
| 4 | Checkbox | Done: checked, indeterminate, description, error, disabled, group with select all |
| 5 | Select | Done: custom listbox, option notes, disabled options, keyboard and type-ahead, error |
| 6 | Alert | Done: info, success, warning, danger; action button; dismiss |
| 7 | Card | Done: default, elevated, interactive (one link), highlight (large number), promo (image only) |
| 8 | Tabs | Done: manual activation, counts, disabled tab, scrolls when narrow |
| 9 | Navigation | Done: desktop bar with avatar; mobile menu below 640px (container query); lighthouse logo |
| 10 | Modal | Done: native dialog, sm/md/lg, Escape, close button, backdrop click, focus return |

All three review checkpoints are approved.

Also in the repo:

| Item | What it is |
| --- | --- |
| Class booking page (`src/pages/ClassBooking`) | A page built only from the components, following the page layout rules in `AGENTS.md`; 6 stories (default, booked and missing time slot, each in light and dark) |
| `setTheme` and `getTheme` (`src/theme`) | Switch between light and dark without mixed colors during the switch; ThemeSwitch stories show an icon-only theme button in light and dark |
| `SunIcon` and `MoonIcon` | Added to the icon set for the theme button |

Known limitation: the Select's option list opens inside the component, so never place a Select inside a container that clips its contents. The **Select → Inside a clipping container** story shows why.

## Project layout

```
.storybook/            Storybook config, theme toolbar, fonts
src/styles/            tokens.css and theme.css
src/components/<Name>/ Component, stories and index for each component
src/icons/             Outline icons that inherit the text color
src/brand/             Lighthouse logo (LighthouseMark)
src/components/Field/  Shared label, helper and error pieces for form controls (internal)
src/theme/             setTheme and getTheme, with the ThemeSwitch stories
src/pages/             Pages built from the components (ClassBooking)
src/index.ts           Package entry: styles, components, icons, theme helpers
AGENTS.md, CLAUDE.md   Rules for AI agents
.mcp.json              Storybook MCP server for Claude Code
```

## Work on it

```sh
git clone https://github.com/nikaomatix/Harborlight.git
cd Harborlight
npm install
```

Never commit to `main`. Start each change on a feature branch, run `npm test` before pushing, and open a pull request for review:

```sh
git switch main
git pull
git switch -c feature/<short-name>
# make the change, then
npm test
git push -u origin feature/<short-name>
```
