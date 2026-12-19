### Reyne of Color

Marketing + design-system site ("Iron & Ichor" dark theme).

#### Stack & Imports

- Next.js 16 (App Router, --turbopack) · React 19 · TypeScript (strict) · styled-components 6 · Storybook 9.
- Alias `@/*` → `src/*`. Import shared components from `@/components` or `@/components/ui`, never deep paths.

#### Commands

- Icons: `npm run icons:build`
- Never run `npx tsc --noEmit`, `npm run lint`, `npm run build`, or `npm run build-storybook`—the user handles all checks and builds manually.

#### Style

- Tabs, single quotes, semicolons, trailing commas, no spaces inside braces (`{Button}`).
- JSDoc on exported components/props; `/* ─── section ─── */` dividers in style files; short _why_-only comments.

#### Hard Rules

- Never hand-edit `src/components/ui/icons/data.ts` (run `npm run icons:build`).
- Use tokens from `src/components/theme/theme.ts` (`props.theme`) or `src/app/globals.css`—no hard-coded hexes.
- Components own their styling; pages only compose/place them.
- Never modify `package.json`, install dependencies, or leave scratch files behind without asking.

#### Context & Response Rules

- Read targeted line ranges over full files; never re-read a file you just edited.
- Prefer targeted commands over repo-wide scans.
- Keep responses brief and scannable (3–6 bullets max). Skip step-by-step narration, line-number breakdowns, and repeated context. Never include a `Verification` section or suggest running checks. End with at most one short question.
- When asked "where were we" or for a status refresher, read `.cline/progress.md` first and summarize in 3–5 bullets.

```

#### Discovery & Search Order
* Before reading file contents or running broad searches, inspect only directory/file names at the top level and in the most relevant folders (`src/app`, `src/components/ui`, `src/components/theme`).
* Choose target files from those names alone; read full files only if small, otherwise read targeted line ranges.
* Only expand to broader `grep`/search or adjacent folders if the file/folder names do not identify where the symbol, route, or style lives.

```
