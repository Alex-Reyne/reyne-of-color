# New UI Component

Scaffold a primitive in `src/components/ui/<Name>/` matching `Button` / `Card` / `Icon` / `Notification`. Follow `02-components.md` and `03-stories.md` conventions.

1. Confirm the component name and one-line purpose if not already provided.
2. Create `src/components/ui/<Name>/`:
   - `<Name>.styles.ts` — `'use client';`, `styled-components` with transient `$`-props, theme tokens, and `/* ─── section ─── */` dividers.
   - `<Name>.tsx` — `'use client';` if using hooks/handlers; typed props with JSDoc; export component and prop types.
   - `<Name>.stories.tsx` — CSF3 (`title: 'Components/<Name>'`, `tags: ['autodocs']`), covering all variants and edge cases.
   - `index.ts` — `export {<Name>} from './<Name>';` and `export type {<Name>Props} from './<Name>';`.
3. Re-export from `src/components/ui/index.ts` (`export * from './<Name>';`).
4. Verify quietly via `npx tsc --noEmit` and `npm run lint -- --quiet`; report only errors.
