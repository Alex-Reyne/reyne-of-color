# `archive-pieces-to-documents`

Moves the archive pieces out of the `archivePage` singleton's inline `pieces[]` array and into their own `archivePiece` documents, then points the page at them by reference.

## Why

Pieces used to live embedded in the one Archive Page document, so a new piece meant adding an array item and there was no per-piece create/edit/list flow. Making each piece its own document (like `galleryPiece`) lets editors add, edit and delete pieces independently in the **Archive Pieces** library, then add the ones they want to the page and drag them into order.

## What it does

1. Reads the `archivePage` document (raw perspective) and takes its inline `pieces[]`.
2. If the singleton has no inline pieces (never seeded), uses the nine shipped pieces from `src/app/archive/page.tsx` instead, so the grid is never left empty.
3. Creates one dot-free-ID document per piece (`archive-piece-<slug>`) carrying every field — including any uploaded image assets.
4. Attaches the shipped `/public` paths as `fallbackImage` / `fallbackDetailImages`, so a piece with no uploaded asset still shows its artwork.
5. Replaces the singleton's inline `pieces` with an ordered array of references to the new documents, so the Archive Page opens already populated and in the old order.

## Run

```bash
cd studio
npx sanity migration run archive-pieces-to-documents               # dry run — review the mutations
npx sanity migration run archive-pieces-to-documents --no-dry-run  # apply
```

⚠️ Run this **after** `seed-archive-page` (that seeder replaces the whole page document). Idempotent but **overwriting**: deterministic ids + `createOrReplace` mean a re-run resets each piece to the snapshot. Take a backup first (`sanity datasets export production`) if you want a safety net.

## Ordering note

The page's `pieces` reference array is the source of truth for grid order — drag the references on the Archive Page to reorder. The library list has no order of its own.
