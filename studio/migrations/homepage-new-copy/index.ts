import {at, defineMigration, patch, set} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

interface SectionBlock {
  _key?: string
  _type?: string
  featuredPiece?: Record<string, unknown> | null
  [key: string]: unknown
}

interface HomepageDoc {
  _id: string
  heroEyebrow?: string | null
  sections?: SectionBlock[] | null
}

/** Merge `defaults` into `target`, keeping any value already present. */
function fill<T extends Record<string, unknown>>(
  target: T,
  defaults: Record<string, unknown>,
): Record<string, unknown> {
  const next: Record<string, unknown> = {...target}
  for (const [key, value] of Object.entries(defaults)) {
    const current = next[key]
    if (current === undefined || current === null || current === '') {
      next[key] = value
    }
  }
  return next
}

/** The Selected Work band's new head link. */
const SELECTED_WORK_FIELDS = {ctaLabel: 'Open Gallery', ctaHref: '/gallery'}

/** The featured piece's new eyebrow and action link. */
const FEATURED_PIECE_FIELDS = {
  meta: 'Featured Build · Archive',
  actionLabel: 'Read Build Notes',
  actionHref: '/archive',
}

/** The Commissions band's new head link, scope card and closing CTA copy. */
const COMMISSIONS_FIELDS = {
  headCta: {label: 'See Pricing & Details', href: '/commissions'},
  scopeLabel: 'Project Scope',
  scopeNote:
    'I specialize in one-off display pieces and small collections (1–5 figures). I don’t take on full-army or bulk-batch painting, or rush deadlines under two weeks.',
  scopeFootnote:
    'Prices are starting estimates in CAD. In-house 3D printing and retail sourcing are rolled into your final quote.',
  closingTitle: 'Have a piece in mind?',
  closingCopy:
    'Every commission includes a firm quote before painting begins, with a 50% deposit to lock your slot. You’ll get email updates at start and milestones, with an optional final-piece review before shipping.',
  closingPrimary: {label: 'Start a Commission', href: '/commissions'},
  closingSecondary: {label: 'View the Gallery', href: '/gallery'},
}

/**
 * Fill the homepage's new fields with the shipped copy.
 *
 * The redesign added a hero eyebrow, the Selected Work head link and featured
 * piece action, and a stack of fields on the Commissions band (its head link,
 * the Project Scope card, and the closing CTA). This writes those values onto the
 * existing document — and only those: any field already set, plus the hero image
 * and every other band, is left exactly as it is. It also drops the retired
 * `pricingNote` from the Commissions band, so Studio stops flagging it as an
 * unknown field.
 *
 * The Competition Record band itself is added by the `homepage-competition-record`
 * migration.
 *
 * Idempotent: a field that already has a value is skipped and an unchanged
 * `sections` array yields no patch, so re-runs are safe.
 *
 * Run (from `studio/`):
 *   npx sanity migration run homepage-new-copy                 # dry run
 *   npx sanity migration run homepage-new-copy --no-dry-run    # execute
 */
export default defineMigration({
  title: 'Fill the homepage’s new fields with the shipped copy',
  documentTypes: ['homepage'],
  async *migrate(
    documents: () => AsyncIterableIterator<SanityDocument>,
    _context: MigrationContext,
  ) {
    for await (const raw of documents()) {
      const doc = raw as unknown as HomepageDoc
      const changes: Array<[string, unknown]> = []

      if (!doc.heroEyebrow) {
        changes.push(['heroEyebrow', 'Reyne of Color'])
      }

      const sections = Array.isArray(doc.sections) ? doc.sections : []
      const nextSections = sections.map(section => {
        if (section._type === 'selectedWork') {
          const merged = fill(section, SELECTED_WORK_FIELDS)
          const featured = (section.featuredPiece ?? {}) as Record<string, unknown>
          return {...merged, featuredPiece: fill(featured, FEATURED_PIECE_FIELDS)}
        }
        if (section._type === 'commissions') {
          const merged = fill(section, COMMISSIONS_FIELDS)
          // Drop the retired pricing-note field so Studio stops flagging it.
          const cleaned = {...merged}
          delete cleaned.pricingNote
          return cleaned
        }
        return section
      })

      if (JSON.stringify(nextSections) !== JSON.stringify(sections)) {
        changes.push(['sections', nextSections])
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
