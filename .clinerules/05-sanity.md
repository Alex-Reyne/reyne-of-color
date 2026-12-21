---
paths:
  - 'src/lib/sanity/**'
  - 'studio/schemaTypes/**'
  - 'src/app/sections/PageBuilder.tsx'
---

### Reyne of Color — Sanity Conventions

- **Studio:** standalone in `/studio`, runs on `sanity dev` (localhost:3333). Built with `template clean`, `sanity` v7, `@sanity/vision` v7.
- **Project:** `x7ju92gy` / `production` dataset. Logged in as `creativereyne@gmail.com` (GitHub).
- The Studio is a **separate app** with its own `package.json`; never import across the `studio/` ↔ `src/` boundary. `studio/` is excluded from the app's `tsconfig` and ESLint.

#### Environment Variables (`.env.local`)

| Variable | Prefix | Where | Purpose |
|---|---|---|---|
| `SANITY_PROJECT_ID` | none | Vercel + local | Public project id |
| `SANITY_DATASET` | none | Vercel + local | Dataset name |
| `SANITY_API_READ_TOKEN` | none | **local only** | Viewer token for draft preview; never add to Vercel |

The client reads with `perspective: 'drafts'` when the token is present and `NODE_ENV !== 'production'`. Production always reads `published` + CDN (`useCdn: true`).

#### Schema Conventions (`studio/schemaTypes/`)

- **One type per file**, exported as a named const, registered in `index.ts`.
- **Page-builder blocks** live in `blocks/` (one file per block). The array type (`pageBuilder.ts`) lists them in insert-menu order.
- **Composite bands** (`selectedWork.ts`, `commissions.ts`) are their own files — they double as page-builder blocks and reusable components.
- **Shared shapes** (e.g. `serviceTier.ts`) are registered object types; bands reference them with `defineArrayMember({type: 'serviceTier'})`.
- **Homepage** is a singleton via `structureTool` config in `sanity.config.ts`; add new singletons the same way.
- **Studio style:** 2-space indent, no semicolons, single quotes, no inner brace spaces (mirrors `sanity.config.ts`).
- Validate after any schema change: `cd studio && npx sanity@latest schemas validate` (expect 0 errors).

#### Data-Layer Conventions (`src/lib/sanity/`)

| File | Purpose |
|---|---|
| `env.ts` | Reads + validates `SANITY_PROJECT_ID` / `DATASET` (server-only, no `NEXT_PUBLIC_`) |
| `client.ts` | `next-sanity` `createClient` — `drafts` perspective locally, `published` + CDN in production |
| `image.ts` | `urlForImage(source).width(…).auto('format').url()` helper (uses `@sanity/image-url`) |
| `types.ts` | **Dependency-free** content shapes — safe to `import type` from client components |
| `<page>.ts` | One file per page: `defineQuery` GROQ string + `Content` type + typed `getPage()` async fetch |

#### Query & Fetch Rules

- Use `defineQuery` from `next-sanity` for type inference.
- Project explicit field lists — never spread `...` (it leaks stale fields after a rename).
- In a page-builder projection, include **every** field for every block type; GROQ returns `null` for fields a given block doesn't have, which is safe.
- Development: `cache: 'no-store'` so a Studio publish shows on the next refresh.
- Production: `{next: {revalidate: …}}` for ISR (homepage uses 60s).
- `useCdn: true` in production only; the local client also sets `perspective: 'drafts'`.

#### Page-Builder Renderer (`src/app/sections/PageBuilder.tsx`)

- **Server Component** that switches on `block._type`.
- Composite bands (`selectedWork`, `commissions`) render through their own components and bring their own container.
- Atomic blocks (`sectionHead`, `ctaButton`, `notificationBlock`, `featureCards`) render the matching primitive inside the shared `.block` rhythm wrapper from `PageBuilder.module.css`.
- `enabled === false` → skip; unknown `_type` → `null`.
- Always use `block._key` for React keys.

#### Adding a New Atomic Block

1. Create `studio/schemaTypes/blocks/<name>.ts` with `defineType({name, title, type: 'object', fields: […]})` and an `enabled` boolean.
2. Add `defineArrayMember({type: '<name>'})` to `studio/schemaTypes/pageBuilder.ts`.
3. Register the export in `studio/schemaTypes/index.ts`.
4. Add a content interface to `src/lib/sanity/types.ts` (dependency-free).
5. Add the member to the `PageBuilderBlock` union in `types.ts`.
6. Add the new fields to the `sections[]` projection in `src/lib/sanity/homepage.ts`.
7. Add a transform case to `toBlock()` in `homepage.ts`.
8. Add a render case to the `PageBuilder.tsx` switch.
9. Validate: `cd studio && npx sanity@latest schemas validate`.

#### Adding a New Composite Band

Same as an atomic block, **plus** create the band component in `src/app/sections/` (`.tsx` + `.module.css`), export it and its props from `src/app/sections/index.ts`, and accept an optional `content` prop with per-field defaults.

#### Images

- **Hero background:** Sanity `image` type with hotspot; resolved via `urlForImage()`.
- **Card / showcase images:** `string` fields pointing to `/public/*` paths. Keep files local unless migrating the whole gallery.
- **Future:** Sanity `image` for gallery pieces needs a `next.config.ts` domain allowlist and the `next-sanity/image` `<Image>` component.

#### Draft Preview (Local Only)

A **viewer** role token (`SANITY_API_READ_TOKEN` in `.env.local`) enables the `drafts` perspective, gated in `client.ts`:

```ts
const previewToken = isProduction ? undefined : process.env.SANITY_API_READ_TOKEN;
```

- **Local:** edit → autosave draft → refresh → visible (no Publish needed).
- **Production:** no token → `published` + CDN; a leaked token is still gated by `NODE_ENV`.
- **Lifecycle:** mint with `sanity tokens create --role viewer --expires-at …`; rotate before expiry.

#### Document IDs

- **Never put a dot in a document `_id`.** Sanity serves only **dot-free** IDs to unauthenticated requests; any dotted ID (e.g. `galleryPiece.<slug>`) is permanently private and invisible to the production (token-less) client — it shows locally only because the reader token is present. Let Sanity generate UUIDs; don't build slug-derived IDs.
- A migration that needs a stable id should use a **dot-free** form (`gallery-piece-elf-rogue`) or a generated UUID — never `type.slug`.
- `studio/migrations/gallery-public-ids` rebuilds the imported gallery under UUIDs after `gallery-import` shipped dotted IDs.

#### CLI Quick Reference

```bash
cd studio
npm run dev                                 # Local Studio (3333)
npx sanity@latest schemas validate          # Validate schema (expect 0 errors)
npx sanity@latest documents create <file.json> [--replace]   # Seed / migrate docs
npx sanity@latest tokens create --role viewer --expires-at … # Mint preview token
npx sanity cors add https://… --credentials # Add production CORS origin
npx sanity manage                           # Project dashboard
```
