import {at, defineMigration, patch, set} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

interface GalleryDoc {
  _id: string
  [key: string]: unknown
}

/**
 * The page copy the redesign added to the `gallery` singleton. `collectionCount`
 * is deliberately absent — the client falls back to the live piece count.
 */
const GALLERY_COPY: Record<string, unknown> = {
  heroEyebrow: 'Gallery',
  heroTitle: 'Finished',
  heroTitleAccent: 'Models',
  heroCopy:
    'Competition entries, display pieces, and collector objects off the desk. Select any piece to inspect full angles, status, and pricing.',
  ctaEyebrow: 'Custom Work',
  ctaTitle: 'Want a similar piece painted?',
  ctaCopy:
    'Most gallery works are one-of-one display pieces, but commissions are open for single heroes, display figures, and custom objects.',
  ctaPrimary: {label: 'Explore Commissions', href: '/commissions'},
  ctaSecondary: {label: 'Read Build Notes', href: '/archive'},
}

/**
 * Fill the gallery singleton's new page copy (hero + closing CTA).
 *
 * The redesign gave `/gallery` its own editorial hero and closing call to action.
 * This writes that copy onto the existing `gallery` document — the title, search
 * placeholder and any field already set are left exactly as they are.
 *
 * Idempotent: a field that already has a value is skipped, so re-runs are safe.
 *
 * Run (from `studio/`):
 *   npx sanity migration run gallery-page-copy                 # dry run
 *   npx sanity migration run gallery-page-copy --no-dry-run    # execute
 */
export default defineMigration({
  title: 'Fill the gallery singleton’s new page copy',
  documentTypes: ['gallery'],
  async *migrate(
    documents: () => AsyncIterableIterator<SanityDocument>,
    _context: MigrationContext,
  ) {
    for await (const raw of documents()) {
      const doc = raw as unknown as GalleryDoc
      const changes: Array<[string, unknown]> = []

      for (const [key, value] of Object.entries(GALLERY_COPY)) {
        const current = doc[key]
        if (current === undefined || current === null || current === '') {
          changes.push([key, value])
        }
      }

      if (changes.length) {
        yield patch(
          doc._id,
          changes.map(([path, value]) => at(path, set(value))),
        )
      }
    }
  },
})
