---
paths:
  - 'src/lib/sanity/**'
  - 'studio/schemaTypes/**'
  - 'studio/sanity.config.ts'
  - 'studio/sanity.cli.ts'
  - 'src/app/sections/PageBuilder.tsx'
---

### Reyne of Color — Sanity Conventions

- **Studio:** standalone in `/studio`, `sanity dev` on localhost:3333 (`sanity` v7 + `@sanity/vision` v7).
- **Project:** `x7ju92gy` / `production` dataset (`creativereyne@gmail.com`, GitHub).
- The Studio is a **separate app** with its own `package.json`; never import across the `studio/` ↔ `src/` boundary.

#### Schema Conventions (`studio/schemaTypes/`)

- **One type per file**, exported as a named const, registered in `index.ts`.
- **Page-builder blocks** live in `blocks/` (one file per block); `pageBuilder.ts` lists them in insert-menu order.
- **Composite bands** (`selectedWork`, `commissions`) are their own files — they double as blocks and reusable components.
- **Shared shapes** (e.g. `serviceTier`) are registered object types referenced with `defineArrayMember({type: …})`.
- **Singletons** (homepage) are wired through `structureTool` in `sanity.config.ts`; add new ones the same way.
- **Studio style:** 2-space indent, no semicolons, single quotes, no inner brace spaces.
- Validate after any schema change: `cd studio && npx sanity@latest schemas validate` (0 errors).

#### Query & Fetch Rules

- Use `defineQuery` from `next-sanity` for type inference.
- Project explicit field lists — never spread `...` (leaks stale fields after a rename).
- Page-builder projections include **every** field for every block type; GROQ returns `null` where a block lacks one.
- Development: `cache: 'no-store'` so a Studio publish shows on the next refresh.
- Production: `{next: {revalidate: …}}` for ISR (homepage 60s) plus `useCdn: true`.

#### Document IDs

- **Never put a dot in a document `_id`.** Sanity serves only **dot-free** IDs to unauthenticated requests; a dotted ID (e.g. `galleryPiece.<slug>`) stays permanently private to the production client. Use generated UUIDs or `gallery-piece-elf-rogue`, never `type.slug`.

Full reference (env vars, data-layer files, PageBuilder renderer, block checklists, images, draft preview, CLI): `studio/README.md`.
