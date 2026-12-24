# Sanity Studio — Reyne of Color

Standalone Studio for project `x7ju92gy` / `production`. Runs on `localhost:3333` via `sanity dev`.

Conventions that must hold every time you touch Sanity code live in `.clinerules/05-sanity.md`; this file is the full reference.

## Environment Variables (`.env.local`)

| Variable | Prefix | Where | Purpose |
|---|---|---|---|
| `SANITY_PROJECT_ID` | none | Vercel + local | Public project id |
| `SANITY_DATASET` | none | Vercel + local | Dataset name |
| `SANITY_API_READ_TOKEN` | none | **local only** | Viewer token for draft preview; never add to Vercel |

The client reads with `perspective: 'drafts'` when the token is present and `NODE_ENV !== 'production'`. Production always reads `published` + CDN (`useCdn: true`).

## Data Layer (`src/lib/sanity/`)

| File | Purpose |
|---|---|
| `env.ts` | Reads + validates `SANITY_PROJECT_ID` / `DATASET` (server-only, no `NEXT_PUBLIC_`) |
| `client.ts` | `next-sanity` `createClient` — `drafts` perspective locally, `published` + CDN in production |
| `image.ts` | `urlForImage(source).width(…).auto('format').url()` helper (uses `@sanity/image-url`) |
| `types.ts` | **Dependency-free** content shapes — safe to `import type` from client components |
| `<page>.ts` | One file per page: `defineQuery` GROQ string + `Content` type + typed `getPage()` async fetch |

## Page Singletons

Each page-level document is a singleton — wired in `sanity.config.ts` so it opens the one document directly, with no create/list flow:

| Document | Route | Fetcher | Renderer |
|---|---|---|---|
| `homepage` | `/` | `src/lib/sanity/homepage.ts` | `src/app/page.tsx` + `src/app/sections/` |
| `commissionsPage` | `/commissions` | `src/lib/sanity/commissionsPage.ts` | `src/app/commissions/` |
| `gallery` | `/gallery` | `src/lib/sanity/gallery.ts` | `src/app/gallery/` |
| `archivePage` | `/archive` | `src/lib/sanity/archivePage.ts` | `src/app/archive/` |

Every field is optional: the page (or its client view) owns a designed default per field, so an unseeded or half-filled document still renders the shipped page. To fill a page's document with the shipped copy, run its seed migration (see **Adding a New Page Singleton**).

### Archive Pieces

Archived-work pieces are **standalone `archivePiece` documents** — a library you create, edit and delete freely in the **Archive Pieces** Studio list. The `archivePage` singleton then holds an ordered **`pieces` reference array**: add the pieces you want on the page and drag to set the grid order (and each case study's numeral). Pieces not added stay off the page. The singleton also holds the hero, work-heading and CTA copy.

Each piece's `mainImage` / `detailImages` are Sanity assets; `fallbackImage` / `fallbackDetailImages` are shipped `/public` paths shown until an editor uploads real media. `description` is the case study's lead paragraph; the `paragraphs` array adds further body paragraphs under it. `studio/migrations/archive-pieces-to-documents/` moves the old inline pieces into documents and points the page at them (and seeds the shipped set when the singleton is empty).

## Page-Builder Renderer (`src/app/sections/PageBuilder.tsx`)

- **Server Component** that switches on `block._type`.
- Composite bands (`selectedWork`, `commissions`) render through their own components and bring their own container.
- Atomic blocks (`sectionHead`, `ctaButton`, `notificationBlock`, `featureCards`) render the matching primitive inside the shared `.block` rhythm wrapper from `PageBuilder.module.css`.
- `enabled === false` → skip; unknown `_type` → `null`.
- Always use `block._key` for React keys.

## Adding a New Atomic Block

1. Create `studio/schemaTypes/blocks/<name>.ts` with `defineType({name, title, type: 'object', fields: […]})` and an `enabled` boolean.
2. Add `defineArrayMember({type: '<name>'})` to `studio/schemaTypes/pageBuilder.ts`.
3. Register the export in `studio/schemaTypes/index.ts`.
4. Add a content interface to `src/lib/sanity/types.ts` (dependency-free).
5. Add the member to the `PageBuilderBlock` union in `types.ts`.
6. Add the new fields to the `sections[]` projection in `src/lib/sanity/homepage.ts`.
7. Add a transform case to `toBlock()` in `homepage.ts`.
8. Add a render case to the `PageBuilder.tsx` switch.
9. Validate: `cd studio && npx sanity@latest schemas validate`.

## Adding a New Composite Band

Same as an atomic block, **plus** create the band component in `src/app/sections/` (`.tsx` + `.module.css`), export it and its props from `src/app/sections/index.ts`, and accept an optional `content` prop with per-field defaults.

## Adding a New Page Singleton

1. Create `studio/schemaTypes/<name>.ts` with `defineType({name, title, type: 'document', fields: […]})` — group the fields if the form is long.
2. Register the export in `studio/schemaTypes/index.ts`.
3. Wire it in `sanity.config.ts`: add an `S.listItem().child(S.document().schemaType('<name>').documentId('<name>'))` entry and add `<name>` to the `documentTypeListItems()` filter.
4. Add the content interface to `src/lib/sanity/types.ts` (dependency-free).
5. Create `src/lib/sanity/<name>.ts` — the `defineQuery` GROQ string + typed `get<Name>()` fetch (copy `homepage.ts` for the ISR / `no-store` split).
6. Render it: a Server Component page that fetches and passes content down; keep any interactivity in a co-located `'use client'` view (as `/gallery` and `/commissions` do). Own a designed default per field.
7. Optionally seed it with a migration — see `studio/migrations/seed-commissions-page/`.
8. Validate: `cd studio && npx sanity@latest schemas validate`.

## Images

Every image on the site is uploaded in the Studio and served from Sanity's CDN
(`cdn.sanity.io`, allow-listed in `next.config.ts`). The data layer resolves each
asset to a sized URL via `urlForImage(source).width(…).auto('format').url()` —
see `image.ts`.

- **Heroes & portraits:** `image` fields with hotspot (`homepage`, `archivePage`,
  `commissionsPage`, `studioPage`, `gallery`).
- **Gallery pieces:** `galleryPiece.images[]` — uploaded artwork; the first is the
  card thumbnail.
- **Studio showcase:** `studioShowcaseCard.image`.
- **Home Selected Work:** `selectedWork.cards[].image` and `featuredPiece.image`.
- **Archive pieces:** `archivePiece.mainImage` + `archivePiece.detailImages[]`.

**Shipped fallbacks.** Where a design ships with artwork, the upload fields sit
alongside clearly-labelled `/public` fallback fields — grouped under **Shipped
fallbacks** in the form (`archivePiece.fallbackImage` / `fallbackDetailImages`,
`archiveFallbackImage`). An uploaded asset always wins; a fallback shows only
until one exists. The homepage's Selected Work band keeps its shipped defaults in
`SelectedWork.tsx` (`DEFAULT_CARDS` / `DEFAULT_FEATURED`) and falls back per slot
when no image is uploaded.

## Draft Preview (Local Only)

A **viewer** role token (`SANITY_API_READ_TOKEN` in `.env.local`) enables the `drafts` perspective, gated in `client.ts`:

```ts
const previewToken = isProduction ? undefined : process.env.SANITY_API_READ_TOKEN;
```

- **Local:** edit → autosave draft → refresh → visible (no Publish needed).
- **Production:** no token → `published` + CDN; a leaked token is still gated by `NODE_ENV`.
- **Lifecycle:** mint with `sanity tokens create --role viewer --expires-at …`; rotate before expiry.

## Publishing Everything

`npm run publish:all` publishes every draft document in the dataset in one pass (the `bulk-publish` migration). `npm run seed:all` writes the shipped copy into the page singletons and the archive-piece library, in dependency order — run it first on a fresh dataset so the pages open pre-filled. Both skip the dry run, so preview with the `npx` forms below.

## CLI Quick Reference

```bash
cd studio
npm run dev                                                  # Local Studio (3333)
npm run publish:all                                          # Publish every draft document
npm run seed:all                                             # Seed page singletons (commissions, studio, archive) + archive pieces
npx sanity@latest schemas validate                           # Validate schema (expect 0 errors)
npx sanity@latest documents create <file.json> [--replace]   # Seed / migrate docs
npx sanity migration run <name> [--no-dry-run]               # Run a scripted migration / seed
npx sanity@latest tokens create --role viewer --expires-at … # Mint preview token
npx sanity cors add https://… --credentials                  # Add production CORS origin
npx sanity manage                                            # Project dashboard
```
