import {at, defineMigration, patch, set} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

interface PieceWithFeatured {
  _id: string
  featured?: boolean | null
}

/**
 * Default `featured` to false on the existing gallery pieces.
 *
 * The `featured` flag was added after the gallery was imported, so the shipped
 * pieces carry no value — Studio then renders the toggle ambiguously. Writing an
 * explicit `false` matches the field's `initialValue` and keeps every piece
 * sorting as non-featured until an editor opts one in.
 *
 * Idempotent: a piece that already has a boolean `featured` is skipped, so
 * re-runs never clobber an editor's choice.
 */
export default defineMigration({
  title: 'Default featured=false on gallery pieces',
  documentTypes: ['galleryPiece'],
  async *migrate(
    documents: () => AsyncIterableIterator<SanityDocument>,
    _context: MigrationContext,
  ) {
    for await (const raw of documents()) {
      const piece = raw as unknown as PieceWithFeatured
      if (typeof piece.featured === 'boolean') continue
      yield patch(piece._id, [at('featured', set(false))])
    }
  },
})
