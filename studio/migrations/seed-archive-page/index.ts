import {createOrReplace, defineMigration} from 'sanity/migrate'

/**
 * Seed the Archive Page singleton with the shipped copy.
 *
 * Writes the one `archivePage` document (`_id: 'archivePage'`) so the Studio
 * opens to the live page's content instead of a blank form. Every field mirrors
 * the fallbacks in `src/app/archive/page.tsx`, so a fresh seed and an unseeded
 * page render identically.
 *
 * The archived-work pieces are no longer embedded here — they are their own
 * `archivePiece` documents, seeded by the `archive-pieces-to-documents`
 * migration. This seeder writes only the page copy (hero, work heading, CTA).
 *
 * `heroBackground` is intentionally left empty: the page then falls back to the
 * shipped `/public` artwork, and an editor uploads real media from the Studio
 * rather than a migration referencing a file the dataset cannot see.
 *
 * ⚠️ Idempotent but overwriting: a fixed id + `createOrReplace` means a re-run
 * resets the document to this snapshot. Run it once, before editors start work.
 *
 * Run (from `studio/`):
 *   npx sanity migration run seed-archive-page                 # dry run
 *   npx sanity migration run seed-archive-page --no-dry-run    # execute
 */
export default defineMigration({
  title: 'Seed the Archive Page singleton',
  documentTypes: ['archivePage'],
  async *migrate() {
    yield createOrReplace({
      _id: 'archivePage',
      _type: 'archivePage',

      /* ─── Hero ─── */
      heroEyebrow: 'Project Archive',
      heroTitle: 'The',
      heroTitleAccent: 'Archive',
      heroCopy:
        'Competition entries, multi-angle build notes, and one-off display pieces from the studio archive.',

      /* ─── Archived Work ─── */
      workEyebrow: 'Selected Pieces',
      workTitle: 'Archived Work',
      workHint: 'Select any piece to read its build notes',

      /* ─── Closing CTA ─── */
      ctaEyebrow: 'Commissions',
      ctaTitle: 'Have a project in mind?',
      ctaCopy:
        'I take on one-off display pieces, tabletop characters, and custom artisan objects in small batches. Share your concept and reference photos for a firm quote.',
      ctaPrimary: {label: 'Request a Commission', href: '/commissions'},
      ctaSecondary: {label: 'Browse the Gallery', href: '/gallery'},
    })
  },
})
