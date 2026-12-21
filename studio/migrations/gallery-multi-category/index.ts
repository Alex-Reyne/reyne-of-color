import {at, defineMigration, patch, set, unset} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

interface LegacyPiece {
  _id: string
  category?: {_type: 'reference'; _ref: string}
  categories?: unknown[]
}

/**
 * Move each galleryPiece from the old single `category` reference to a
 * `categories` array (one entry to start), then drop the old field.
 *
 * Idempotent: a piece that already has `categories` is skipped, so re-runs are
 * safe and any categories added later are never overwritten.
 */
export default defineMigration({
  title: 'Move galleryPiece.category into categories[]',
  documentTypes: ['galleryPiece'],
  async *migrate(
    documents: () => AsyncIterableIterator<SanityDocument>,
    _context: MigrationContext,
  ) {
    for await (const raw of documents()) {
      const piece = raw as unknown as LegacyPiece
      if (!piece.category || piece.categories?.length) continue

      yield patch(piece._id, [
        at('categories', set([{...piece.category, _key: 'category'}])),
        at('category', unset()),
      ])
    }
  },
})
