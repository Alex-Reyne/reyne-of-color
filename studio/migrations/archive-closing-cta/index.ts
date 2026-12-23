import {at, defineMigration, patch, set} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

interface ArchivePageDoc {
  _id: string
  ctaSecondary?: {label?: string; href?: string} | null
}

/** The new secondary action — through to the gallery. */
const CTA_SECONDARY = {label: 'Browse the Gallery', href: '/gallery'}

/**
 * Point the archive closing secondary CTA at the gallery.
 *
 * The closing call-to-action's secondary button used to send visitors back to
 * `/studio`; it now reads `Browse the Gallery` and links to `/gallery`. This
 * rewrites that one field on the `archivePage` document, leaving the primary
 * action and every other field untouched.
 *
 * Idempotent: a document already carrying the new value yields no patch, so
 * re-runs are safe.
 *
 * Run (from `studio/`):
 *   npx sanity migration run archive-closing-cta                 # dry run
 *   npx sanity migration run archive-closing-cta --no-dry-run    # execute
 */
export default defineMigration({
  title: 'Point the archive closing secondary CTA at the gallery',
  documentTypes: ['archivePage'],
  async *migrate(
    documents: () => AsyncIterableIterator<SanityDocument>,
    _context: MigrationContext,
  ) {
    for await (const raw of documents()) {
      const doc = raw as unknown as ArchivePageDoc
      const current = doc.ctaSecondary ?? {}

      if (current.label === CTA_SECONDARY.label && current.href === CTA_SECONDARY.href) {
        continue
      }

      yield patch(doc._id, [at('ctaSecondary', set(CTA_SECONDARY))])
    }
  },
})
