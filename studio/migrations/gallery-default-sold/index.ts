import {at, defineMigration, patch, set} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

interface PieceWithSold {
  _id: string
  sold?: boolean | null
}

/**
 * Default `sold` to false on the gallery pieces that carry no value.
 *
 * The import only wrote `sold` when a piece was actually sold, so the available
 * ones were left unset — Studio then renders the toggle ambiguously. Writing an
 * explicit `false` matches the field's `initialValue`; any piece already marked
 * sold (or explicitly available) is left untouched.
 *
 * Idempotent: a piece that already has a boolean `sold` is skipped, so re-runs
 * never flip an editor's choice.
 */
export default defineMigration({
  title: 'Default sold=false on gallery pieces',
  documentTypes: ['galleryPiece'],
  async *migrate(
    documents: () => AsyncIterableIterator<SanityDocument>,
    _context: MigrationContext,
  ) {
    for await (const raw of documents()) {
      const piece = raw as unknown as PieceWithSold
      if (typeof piece.sold === 'boolean') continue
      yield patch(piece._id, [at('sold', set(false))])
    }
  },
})
