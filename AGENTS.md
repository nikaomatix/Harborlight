# Harborlight design system: agent rules

Harborlight is a fictional community workshop booking platform. This repo holds its React design system: tokens, 10 core components, and their Storybook stories. The visual reference is the Harborlight component prototype; the written specs are the "Harborlight component plan" and "Harborlight color system" docs.

## Design system rules

- Use only the Harborlight Tailwind utilities generated from `src/styles/theme.css` (for example `bg-action-primary-bg`, `text-text-secondary`, `rounded-full`). Never use raw hex values, CSS variables directly in components, arbitrary values (`bg-[#1F5FA8]`, `p-[13px]`), or default Tailwind palette classes (`bg-blue-600`). The default palette is switched off on purpose.
- Reuse the 10 core components (Button, Badge, TextInput, Checkbox, Select, Alert, Card, Tabs, Navigation, Modal) before creating anything new. Check the Storybook MCP documentation first.
- New components, variants, props or tokens require approval: list them as proposals, do not add them.
- Every component change includes updated stories for all states, in light and dark mode (`globals: { theme: 'dark' }`).
- All stories pass the accessibility tests (WCAG 2.2 AA) before review: `npm test`.
- Text: Inter (`font-sans`) for UI and body text, Space Grotesk (`font-display`) for headings and featured numbers. Sentence case for labels and buttons.
- Focus: filled and secondary controls use `shadow-focus-gap`; tertiary controls use `shadow-focus`. Never remove a focus style.
- Theme: switch between light and dark only with `setTheme('light' | 'dark')` from the package (`getTheme()` reads the current one). Never set `data-theme` yourself: during a direct switch the components' 150ms color fades mix light and dark colors, which fails contrast checks.
- Select: never place it inside a container that clips its contents (`overflow-hidden`, `overflow-auto`, `overflow-scroll`, `overflow-clip`). Its option list opens inside the component and would be cut off, and the container may scroll and hide the field. Leave room below the field for the open list.

## Page layout

Spacing for screens and pages built from the components, taken from the Harborlight prototype. Use Tailwind's spacing scale (1 step = 4px); never arbitrary values.

- Navigation: full width at the top of the page, outside the content container.
- Content container: `mx-auto w-full max-w-310 px-5 pt-6 pb-16` (1240px wide; 20px sides, 24px top, 64px bottom).
- Sections: stack with `flex flex-col gap-5` (20px between sections). A section heading sits 12px above its content (`gap-3` inside the section).
- Card grids: `grid gap-5` (20px between cards) with `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`. Never place cards side by side without a gap.
- Forms: fields stack with `flex flex-col gap-5`; related checkboxes in a `fieldset` stack with `gap-3`; the form's buttons sit in a row with `gap-3`, 24px below the last field (`mt-6`).
- Inline groups (badges, buttons, icon rows): `flex flex-wrap items-center gap-3`.
- Every page or screen story uses `parameters: { layout: 'fullscreen' }`, so the container's own padding shows as it will in the product.

## Boundaries

- Work only on feature branches; never commit to `main`.
- Do not change token values in `src/styles/tokens.css` without approval.
- Do not remove or rename existing props without approval.

## Checkpoints

Stop and wait for approval after: (1) the plan, (2) the first component draft, (3) before opening a pull request.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
