---
paths:
  - '**/*.stories.tsx'
---

# Storybook Conventions

- **Format:** CSF3 using `Meta` and `StoryObj`, ending meta with `} satisfies Meta<typeof X>;`.
- **Metadata:** Set `title: 'Components/<Name>'` and `tags: ['autodocs']`.
- **Docs & Controls:** Add component docs via `meta.parameters.docs.description.component` (array of lines joined with `\n`), add JSDoc above each story, and group controls with `table: {category: 'Appearance' | 'Content' | 'State' | 'Events'}`.
- **Coverage:** Include all variants, sizes, and edge cases (disabled, long text). Stories already mount inside `ThemeProvider` (`.storybook/preview.tsx`).
- When a component has required callback props (e.g. `onClose`), include stub callbacks (`onClose: () => {}`) in each story's `args` so `StoryObj<typeof meta>` type-checks.
