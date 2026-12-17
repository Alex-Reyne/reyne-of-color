---
paths:
  - 'src/components/**'
  - 'src/app/**/*.module.css'
---

# Component & Styling Conventions

- **Primitives (`src/components/ui/<Name>/`):** Include `<Name>.tsx`, `<Name>.styles.ts`, `<Name>.stories.tsx`, and `index.ts` (`export {X} from './X';` + `export type {XProps} from './X';`), then re-export from `src/components/ui/index.ts`.
- **Styled-components:** Keep styles strictly in `<Name>.styles.ts` using transient `$`-props (`$variant`, `$size`) and theme tokens (`${({theme}) => theme.colors.primary}`).
- **Client boundary:** Add `'use client';` to any file using hooks, event handlers, or `styled-components` (including `.styles.ts`).
- **Page sections (`src/app/sections/`):** Server Components (`<Section>.tsx` + `<Section>.module.css`) exported from `sections/index.ts`; style with CSS variables from `src/app/globals.css`.
