import {at, defineMigration, patch, set} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

interface StudioPageDoc {
  _id: string
  ctaEyebrow?: string | null
  ctaTitle?: string | null
  ctaCopy?: string | null
  ctaPrimary?: {label?: string; href?: string} | null
  ctaSecondary?: {label?: string; href?: string} | null
}

/**
 * The shipped closing-CTA copy — mirrors the fallbacks in
 * `src/app/studio/page.tsx`.
 */
const CTA_FIELDS = {
  ctaEyebrow: 'Next Step',
  ctaTitle: 'Have a piece in mind?',
  ctaCopy:
    'Commissions are open for single heroes, display models, and custom objects. Browse finished work in the gallery or check rates to start a brief.',
  ctaPrimary: {label: 'Explore Commissions', href: '/commissions'},
  ctaSecondary: {label: 'Open Gallery', href: '/gallery'},
}

/**
 * Fill the Studio page's new closing CTA with the shipped copy.
 *
 * The redesign added a halo call-to-action band at the foot of `/studio`. This
 * writes its copy onto the existing `studioPage` document — and only the fields
 * that are still empty: any value an editor has already set, plus every other
 * band, is left exactly as it is.
 *
 * Idempotent: a field that already has a value is skipped, so re-runs are safe.
 *
 * Run (from `studio/`):
 *   npx sanity migration run studio-page-cta                 # dry run
 *   npx sanity migration run studio-page-cta --no-dry-run    # execute
 */
export default defineMigration({
  title: 'Fill the Studio page’s closing CTA with the shipped copy',
  documentTypes: ['studioPage'],
  async *migrate(
    documents: () => AsyncIterableIterator<SanityDocument>,
    _context: MigrationContext,
  ) {
    for await (const raw of documents()) {
      const doc = raw as unknown as StudioPageDoc
      const changes: Array<[string, unknown]> = []

      if (!doc.ctaEyebrow) changes.push(['ctaEyebrow', CTA_FIELDS.ctaEyebrow])
      if (!doc.ctaTitle) changes.push(['ctaTitle', CTA_FIELDS.ctaTitle])
      if (!doc.ctaCopy) changes.push(['ctaCopy', CTA_FIELDS.ctaCopy])
      if (!doc.ctaPrimary) changes.push(['ctaPrimary', CTA_FIELDS.ctaPrimary])
      if (!doc.ctaSecondary) changes.push(['ctaSecondary', CTA_FIELDS.ctaSecondary])

      if (changes.length) {
        yield patch(
          doc._id,
          changes.map(([path, value]) => at(path, set(value))),
        )
      }
    }
  },
})
