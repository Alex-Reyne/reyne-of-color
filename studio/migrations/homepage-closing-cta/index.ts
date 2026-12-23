import {at, defineMigration, patch, set} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

interface SectionBlock {
  _type?: string
  closingPrimary?: {label?: string; href?: string} | null
  [key: string]: unknown
}

interface HomepageDoc {
  _id: string
  sections?: SectionBlock[] | null
}

/** The Commissions band's new closing primary action. */
const CLOSING_PRIMARY = {label: 'Start a Commission', href: '/commissions'}

/**
 * Relabel the homepage closing CTA's primary action.
 *
 * The Commissions band's closing halo box used to repeat the section-head link
 * (`See Pricing & Details`). It now reads `Start a Commission` — distinct from
 * the head link directly above it — while keeping its `/commissions` target.
 * This rewrites the `closingPrimary` label on the band, preserving any custom
 * `href` an editor has set, and leaves the head link and every other field
 * untouched.
 *
 * Idempotent: a band already carrying the new label yields no patch, so re-runs
 * are safe.
 *
 * Run (from `studio/`):
 *   npx sanity migration run homepage-closing-cta                 # dry run
 *   npx sanity migration run homepage-closing-cta --no-dry-run    # execute
 */
export default defineMigration({
  title: 'Relabel the homepage closing CTA’s primary action',
  documentTypes: ['homepage'],
  async *migrate(
    documents: () => AsyncIterableIterator<SanityDocument>,
    _context: MigrationContext,
  ) {
    for await (const raw of documents()) {
      const doc = raw as unknown as HomepageDoc
      const sections = Array.isArray(doc.sections) ? doc.sections : []

      let changed = false
      const nextSections = sections.map(section => {
        if (section._type !== 'commissions') return section
        const current = section.closingPrimary ?? {}
        if (current.label === CLOSING_PRIMARY.label) return section
        changed = true
        return {
          ...section,
          closingPrimary: {
            label: CLOSING_PRIMARY.label,
            href: current.href || CLOSING_PRIMARY.href,
          },
        }
      })

      if (changed) {
        yield patch(doc._id, [at('sections', set(nextSections))])
      }
    }
  },
})
