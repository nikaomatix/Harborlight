# Harborlight design system

React components, design tokens and Storybook for **Harborlight**, a fictional community workshop booking platform. Storybook runs an MCP server so AI agents such as Claude can read the components, write stories and run tests.

**Status: checkpoint 1 of 2.** Tokens, Tailwind setup, Storybook (with MCP, accessibility and test addons) and the **Button** component are done. The other nine core components come in checkpoint 2.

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
- Dark mode: set `data-theme="dark"` on any ancestor. The `dark:` variant follows the same attribute. In Storybook, use the theme switcher in the toolbar (from `@storybook/addon-themes`); the **Backgrounds** menu offers the canvas, surface, subtle and inverse token colors.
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

All 74 story tests pass, including the accessibility checks (`npm test`). Review status: checkpoint 2 (full set) waiting for review.

## Project layout

```
.storybook/            Storybook config, theme toolbar, fonts
src/styles/            tokens.css and theme.css
src/components/<Name>/ Component, stories and index for each component
src/icons/             Outline icons that inherit the text color
src/brand/             Lighthouse logo (LighthouseMark)
src/components/Field/  Shared label, helper and error pieces for form controls (internal)
src/index.ts           Package entry: styles, components, icons
AGENTS.md, CLAUDE.md   Rules for AI agents
.mcp.json              Storybook MCP server for Claude Code
```

## Put it on GitHub

```sh
git init
git add .
git commit -m "Harborlight design system: checkpoint 1"
git branch -M main
git remote add origin https://github.com/<your-account>/harborlight-design-system.git
git push -u origin main
```

Create the empty repository on GitHub first (no README, so the push doesn't conflict). After that first push, follow the agent rule and do new work on feature branches.
