import {at, defineMigration, patch, unset} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

/**
 * Drop the retired numeric `order` field from gallery categories and pieces.
 *
 * Categories now order by drag-and-drop (`orderRank`) and pieces sort
 * automatically (featured → available → newest, in the gallery query), so
 * `order` is gone from both schemas. The import left it on the existing docs,
 * where Studio flags it as an unknown field — this clears it.
 *
 * Idempotent: a document that no longer has `order` yields no patch, so re-runs
 * are safe.
 */
export default defineMigration({
  title: 'Drop retired order field from gallery categories & pieces',
  documentTypes: ['galleryCategory', 'galleryPiece'],
  async *migrate(
    documents: () => AsyncIterableIterator<SanityDocument>,
    _context: MigrationContext,
  ) {
    for await (const doc of documents()) {
      if (!doc._id || !('order' in doc)) continue
      yield patch(doc._id, [at('order', unset())])
    }
  },
})
