---
name: build-component
description: Scaffold a new UI primitive in src/components/ui (Reyne of Color / Iron & Ichor design system) with exact files, styled-components + theme tokens, CSF3 Storybook stories, and barrel exports. Use when asked to add, build, or create a UI component or primitive.
---

# Build a UI Component

Scaffold a primitive in `src/components/ui/<Name>/` matching existing primitives (`Button` for variant/size maps + button/link twins, `Card` for multi-variant archetype, `Notification` for minimal single-variant).

## 1. File Structure & Exports

Create all four PascalCase files in `src/components/ui/<Name>/`:

- `<Name>.tsx` — component + props
- `<Name>.styles.ts` — styled-components, transient types, design maps
- `<Name>.stories.tsx` — CSF3 stories + autodocs
- `index.ts` — `export {Widget} from './Widget';` and `export type {WidgetProps, WidgetVariant} from './Widget';`

Then add `export * from './<Name>';` alphabetically to `src/components/ui/index.ts`. Import shared pieces from `@/components/ui` or `@/components/ui/icons`, never deep paths.

## 2. `<Name>.tsx`

- Start with `'use client';`. Import styled elements and union types from `./<Name>.styles`, and re-export the types (`export type {WidgetVariant} from './<Name>.styles';`).
- Add a concise JSDoc above the component (role + edge cases) and above each exported prop (stating _why_ / where used).
- Set defaults in destructured params (`variant = 'primary'`), never inline `??` chains; spread `...rest` onto the root element.
- **Twin elements** (e.g., `Button`/`ButtonLink`, `Card`/`CardLink`): share one `css` block in `.styles.ts`, build two styled roots, and export two components.

```tsx
'use client';

import type {ButtonHTMLAttributes} from 'react';
import {StyledWidget} from './Widget.styles';
import type {WidgetVariant} from './Widget.styles';

export type {WidgetVariant} from './Widget.styles';

export interface WidgetProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	/** Visual treatment. */
	variant?: WidgetVariant;
}

/** One-line role, then any usage caveat. */
export function Widget({variant = 'primary', ...rest}: WidgetProps) {
	return <StyledWidget \$variant={variant} {...rest} />;
}
```

## 3. `<Name>.styles.ts`

- Start with `'use client';`. Keep all styles here (never in `.tsx`).
- Section order: `/* ─── Types ─── */` → `/* ─── Helpers ─── */` (opt) → `/* ─── Designs ─── */` → `/* ─── Shared styles ─── */` (opt) → `/* ─── Styled elements ─── */`.
- Export variant/size unions (`export type WidgetVariant = 'primary' | 'secondary';`).
- Define transient `$`-prop interfaces (`interface StyledWidgetProps { $variant: WidgetVariant; }`) so styling props never reach the DOM.
- Model variant/size styles as lookup maps of `css` blocks (`${({$variant}) => variantStyles[$variant]}`).
- Type accent helpers as `{theme: AppTheme; $accent: X}` (`AppTheme` from `../../theme`).
- Include `&:hover:not(:disabled)`, `&:focus-visible { outline: 2px solid ${({theme}) => theme.colors.accent}; }`, disabled states, and `@media (max-width: 700px)` for stacking layouts.

## 4. `<Name>.stories.tsx`

- CSF3 with `Meta` / `StoryObj`, ending meta with `} satisfies Meta<typeof X>;`.
- Set `title: 'Components/<Name>'`, `component`, `tags: ['autodocs']`, and `parameters.docs.description.component` (array of lines `.join('\n')` including a `| Prop | Values | Notes |` table).
- Configure `argTypes` (`control`, `options`, `description`, `table: {category, defaultValue: {summary}}` using categories `'Appearance' | 'Content' | 'State' | 'Events' | 'Layout' | 'Behaviour'`; set `control: false` on non-tweakable props) and mirror component defaults in `args`.
- Add JSDoc + `parameters.docs.description.story` on every story.
- Cover default/variants, sizes, disabled, long text, slots, and an args-driven showcase/row story. Stories already mount inside `ThemeProvider` (`.storybook/preview.tsx`); reference `/public` artwork directly. Optionally constrain preview width via a `Decorator` reading `context.parameters.<name>Width`.

## 5. Verify (run quiet, quote failures only)

```bash
npx tsc --noEmit && npm run lint -- --quiet && npm run build 2>&1 | tail -n 40
```

## Theme Tokens (`src/components/theme/theme.ts`)

| Group             | Tokens                                                          |
| ----------------- | --------------------------------------------------------------- |
| `colors` brand    | `primary` `primaryBright` `secondary` `tertiary` `neutral`      |
| `colors` accents  | `accent` `accentBright` `sand` `steel`                          |
| `colors` surfaces | `background` `surface` `surfaceRaised` `surfaceHigh` `inverted` |
| `colors` text     | `text` `textMuted` `textFaint` `ink` `onAccent`                 |
| `colors` borders  | `border` `borderStrong` `borderFaint`                           |
| `colors` states   | `danger` `dangerBright`                                         |
| `gradients`       | `page` `accent`                                                 |
| `fonts`           | `headline` (Newsreader) `body` `label` (Work Sans)              |
| `radii`           | `sm` `md` `lg` `pill` `round`                                   |
| `shadows`         | `sm` `md` `lg` `danger`                                         |
| `transitions`     | `base` `lift`                                                   |

- **Icons:** Import named components from `@/components/ui` (`<Sword />`); decorative by default (omit `label`).
