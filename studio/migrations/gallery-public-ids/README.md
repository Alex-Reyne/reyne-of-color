# `gallery-public-ids`

Rebuilds the gallery documents under public (dot-free) IDs.

## Why

Sanity serves only documents whose `_id` contains **no dot** to unauthenticated requests. Every dotted ID — including the slug-derived IDs `gallery-import` shipped (`galleryCategory.dark-souls`, `galleryPiece.dnd-minis-elf-rogue`) — is permanently private and invisible to the production client, which reads anonymously (no token). Local dev hid the problem because it reads with `SANITY_API_READ_TOKEN`.

Symptom: in production only the one piece created by hand in Studio (a UUID) appeared; every imported piece and every category was missing.

## What it does

1. Gives every dotted `galleryCategory` a new UUID-id twin, carrying `key`, `label`, `price` and `orderRank`.
2. Gives every dotted `galleryPiece` a new UUID-id twin, reusing its existing image assets and repointing its category references at the new category IDs.
3. Repoints the category references of dot-free pieces (e.g. "Casca") without changing their ID.
4. Deletes the old dotted documents, so Studio shows one clean set.

## Run

```bash
cd studio
npx sanity migration run gallery-public-ids               # dry run — review the mutations
npx sanity migration run gallery-public-ids --no-dry-run  # apply
```

Idempotent: once no dotted documents remain it finds nothing to do. Take a backup first (`sanity datasets export production`) if you want a safety net.

## Ordering note

IDs can't be changed in place, so pieces are re-created and get a fresh `_createdAt` (all tied). The gallery query (`src/lib/sanity/gallery.ts`) adds `name asc` after `_createdAt desc`, so the grid order stays deterministic. There's no original order to restore — `gallery-drop-order` already removed the old `order` field from pieces.
