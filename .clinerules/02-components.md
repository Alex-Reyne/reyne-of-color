---
paths:
  - 'src/components/**'
  - 'src/app/**/*.module.css'
---

## Component Reuse Policy (STRICT)

**Always reuse existing components before creating new ones.**

Before building any UI, section, card, button, header, or layout element:

1. **Search the existing component library first** (check the project's components directory and any component docs listed in `02-components.md` / `04-docs.md`).
2. **Default to reuse or composition:** Use an existing component as-is, pass props/variants, or compose existing primitives together rather than writing duplicate markup or creating a one-off component.
3. **Do NOT create a new component unless one of these is true:**
   - No existing component can satisfy the functional or layout requirement.
   - Extending an existing component would make it overly complex, break its single responsibility, or create awkward prop flags/conditionals.
   - The UI represents a genuinely distinct, reusable pattern for this use case.
4. **If you believe a new component is needed:**
   - Briefly state _why_ no existing component fits (name the closest existing component(s) you checked).
   - Follow `.clinerules/workflows/new-component.md` (and `.cline/skills/build-component/SKILL.md` if applicable) to create it cleanly.

# Component & Styling Conventions

- **Primitives (`src/components/ui/<Name>/`):** Include `<Name>.tsx`, `<Name>.styles.ts`, `<Name>.stories.tsx`, and `index.ts` (`export {X} from './X';` + `export type {XProps} from './X';`), then re-export from `src/components/ui/index.ts`.
- **Styled-components:** Keep styles strictly in `<Name>.styles.ts` using transient `$`-props (`$variant`, `$size`) and theme tokens (`${({theme}) => theme.colors.primary}`).
- **Client boundary:** Add `'use client';` to any file using hooks, event handlers, or `styled-components` (including `.styles.ts`).
- **Page sections (`src/app/sections/`):** Server Components (`<Section>.tsx` + `<Section>.module.css`) exported from `sections/index.ts`; style with CSS variables from `src/app/globals.css`.
