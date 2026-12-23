import {at, defineMigration, patch, set} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

/** A homepage `sections` entry as the document stores it. */
interface SectionBlock {
  _key?: string
  _type?: string
  [key: string]: unknown
}

interface HomepageDoc {
  _id: string
  sections?: SectionBlock[] | null
}

/**
 * The Competition Record band, mirroring the shipped defaults in
 * `src/app/sections/CompetitionRecord.tsx`.
 */
const COMPETITION_RECORD_BLOCK = {
  _key: 'competition-record',
  _type: 'competitionRecord',
  enabled: true,
  eyebrow: 'Competition Record',
  headline: 'Judged & Awarded',
  ctaLabel: 'View Full Showcase',
  ctaHref: '/studio',
  awards: [
    {
      _key: 'award-red-claw',
      _type: 'awardItem',
      icon: 'crown',
      label: 'Red Claw · 2024–2026',
      title: '3× Red’s Choice Winner',
      copy: 'Best in Show for Morrigan & Ork Kommando, plus 2nd Place for the Forever Mine diorama at Red Claw Gaming.',
    },
    {
      _key: 'award-gamecon',
      _type: 'awardItem',
      icon: 'crest',
      label: 'GameCon Canada · June 2026',
      title: 'Bronze & Silver Medals',
      copy: 'Awarded Bronze and Silver in the Single and Large Miniature categories for Android Monk & Nameless Hero.',
    },
    {
      _key: 'award-nomnom',
      _type: 'awardItem',
      icon: 'sparkles',
      label: 'NomNom Figures · Feb 2025',
      title: 'Featured Chibi Champ',
      copy: 'Leafeon selected as the Chibi Champ feature in NomNom Figures’ inaugural monthly magazine.',
    },
  ],
}

/** The shipped band order, used only when a homepage has no sections at all. */
const DEFAULT_SECTIONS = [
  {_key: 'selected-work', _type: 'selectedWork', enabled: true},
  COMPETITION_RECORD_BLOCK,
  {_key: 'commissions', _type: 'commissions', enabled: true},
]

/**
 * Add the Competition Record band to the homepage.
 *
 * The homepage body comes from the `homepage` document's `sections` array, so a
 * document seeded before this band existed renders without it — the band only
 * appears via `DEFAULT_BLOCKS` when no document exists. This slots the band in
 * after Selected Work (before Commissions), or seeds the shipped order when the
 * document has no sections yet.
 *
 * Idempotent: a homepage that already has a `competitionRecord` block is left
 * untouched, so re-runs are safe.
 *
 * Run (from `studio/`):
 *   npx sanity migration run homepage-competition-record                 # dry run
 *   npx sanity migration run homepage-competition-record --no-dry-run    # execute
 */
export default defineMigration({
  title: 'Add the Competition Record band to the homepage',
  documentTypes: ['homepage'],
  async *migrate(
    documents: () => AsyncIterableIterator<SanityDocument>,
    _context: MigrationContext,
  ) {
    for await (const raw of documents()) {
      const doc = raw as unknown as HomepageDoc
      const sections = Array.isArray(doc.sections) ? doc.sections : []

      // Idempotent: never add a second copy.
      if (sections.some(section => section._type === 'competitionRecord')) continue

      let next: SectionBlock[]
      if (sections.length === 0) {
        next = DEFAULT_SECTIONS
      } else {
        // Slot it after Selected Work — i.e. immediately before Commissions.
        const commissionsAt = sections.findIndex(section => section._type === 'commissions')
        const insertAt = commissionsAt === -1 ? sections.length : commissionsAt
        next = [
          ...sections.slice(0, insertAt),
          COMPETITION_RECORD_BLOCK,
          ...sections.slice(insertAt),
        ]
      }

      yield patch(doc._id, [at('sections', set(next))])
    }
  },
})
