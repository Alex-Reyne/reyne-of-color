import {randomUUID} from 'node:crypto'
import {createClient} from '@sanity/client'
import {at, createOrReplace, del, defineMigration, patch, set} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

/* ─── helpers ─── */

/** Public reads only reach documents whose `_id` has no dot in it. */
const isPrivateId = (id: string) => id.includes('.')

/**
 * A real read client built from the migration runner's credentials.
 *
 * The runner hands the migration a `context.client` that is a Proxy; reads made
 * through it detach `this` and break private-field access. Like the gallery
 * import, we build our own client from the runner's config instead. Reads use
 * `perspective: 'raw'` so the dotted documents are visible.
 */
function readClient(context: MigrationContext) {
  const config = context.client.config() as unknown as {
    projectId?: string
    dataset?: string
    apiVersion?: string
    token?: string
  }
  const token = config.token ?? process.env.SANITY_AUTH_TOKEN
  if (!config.projectId || !config.dataset || !token) {
    throw new Error('Missing Sanity credentials — run `sanity login` first.')
  }
  return createClient({
    projectId: config.projectId,
    dataset: config.dataset,
    apiVersion: config.apiVersion ?? '2025-01-01',
    token,
    useCdn: false,
  })
}

/* ─── raw shapes ─── */

interface RawReference {
  _type: 'reference'
  _ref: string
  _key?: string
}

interface RawCategory {
  _id: string
  key?: string
  label?: string
  price?: number | null
  orderRank?: string
}

interface RawPiece {
  _id: string
  name?: string
  categories?: RawReference[]
  images?: unknown[]
  price?: number | null
  sold?: boolean | null
  featured?: boolean | null
}

/* ─── migration ─── */

/**
 * Re-create the gallery documents under dot-free IDs so they are public.
 *
 * `gallery-import` gave every document a dotted, slug-derived ID
 * (`galleryCategory.dark-souls`, `galleryPiece.dnd-minis-elf-rogue`). The
 * Content Lake treats any `_id` containing a `.` as a private sub-path: it is
 * never served to unauthenticated requests, whatever perspective is asked for.
 * Production reads anonymously, so it only ever saw the one piece made by hand
 * in Studio (its ID is a UUID) — every imported piece and every category was
 * invisible.
 *
 * IDs can't be changed in place, so this rebuilds them:
 *   1. Every dotted category gets a new UUID-id twin — `key`, `label`, `price`
 *      and the drag-and-drop `orderRank` carried over.
 *   2. Every dotted piece gets a new UUID-id twin, its category references
 *      repointed at the new category IDs and its image assets reused as-is.
 *   3. Dot-free pieces (hand-made ones such as "Casca") keep their ID; only
 *      their category references are repointed.
 *   4. The old dotted documents are deleted, so Studio shows one clean set.
 *
 * Idempotent: once the dotted documents are gone the migration finds nothing
 * left to do. Run (from `studio/`):
 *   npx sanity migration run gallery-public-ids                 # dry run — preview
 *   npx sanity migration run gallery-public-ids --no-dry-run    # execute
 */
export default defineMigration({
  title: 'Re-create gallery documents with public (dot-free) IDs',
  documentTypes: ['galleryCategory', 'galleryPiece'],
  async *migrate(
    _documents: () => AsyncIterableIterator<SanityDocument>,
    context: MigrationContext,
  ) {
    const client = readClient(context)

    const categories = await client.fetch<RawCategory[]>(
      `*[_type == "galleryCategory"]`,
      {},
      {perspective: 'raw'},
    )
    const pieces = await client.fetch<RawPiece[]>(
      `*[_type == "galleryPiece"]`,
      {},
      {perspective: 'raw'},
    )

    const dottedCategories = categories.filter(category => isPrivateId(category._id))
    const dottedPieces = pieces.filter(piece => isPrivateId(piece._id))

    // 1. New category twins, remembering the old → new id mapping.
    const categoryIds: Record<string, string> = {}
    for (const category of dottedCategories) {
      const id = randomUUID()
      categoryIds[category._id] = id
      yield createOrReplace({
        _id: id,
        _type: 'galleryCategory',
        ...(category.key ? {key: category.key} : {}),
        ...(category.label ? {label: category.label} : {}),
        ...(category.price != null ? {price: category.price} : {}),
        ...(category.orderRank ? {orderRank: category.orderRank} : {}),
      })
    }

    // Repoint a piece's category references at the new IDs. References the map
    // doesn't know (already-migrated ones) are left untouched.
    const repoint = (references: RawReference[] = []): RawReference[] =>
      references
        .filter(reference => reference && typeof reference._ref === 'string')
        .map(reference =>
          categoryIds[reference._ref]
            ? {...reference, _ref: categoryIds[reference._ref]}
            : reference,
        )

    // 2. New piece twins for the dotted pieces.
    for (const piece of dottedPieces) {
      yield createOrReplace({
        _id: randomUUID(),
        _type: 'galleryPiece',
        ...(piece.name ? {name: piece.name} : {}),
        categories: repoint(piece.categories),
        images: piece.images ?? [],
        ...(piece.price != null ? {price: piece.price} : {}),
        ...(typeof piece.sold === 'boolean' ? {sold: piece.sold} : {}),
        ...(typeof piece.featured === 'boolean' ? {featured: piece.featured} : {}),
      })
    }

    // 3. Dot-free pieces keep their ID — only repoint their category references.
    for (const piece of pieces) {
      if (isPrivateId(piece._id)) continue
      const references = piece.categories ?? []
      if (!references.some(reference => categoryIds[reference._ref])) continue
      yield patch(piece._id, [at('categories', set(repoint(references)))])
    }

    // 4. Remove the old dotted documents.
    for (const piece of dottedPieces) yield del(piece._id)
    for (const category of dottedCategories) yield del(category._id)
  },
})
