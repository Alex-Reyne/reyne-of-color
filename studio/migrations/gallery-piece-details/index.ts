import {at, defineMigration, patch, set} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

interface GalleryPieceDoc {
  _id: string
  name?: string | null
  label?: string | null
  tag?: string | null
}

/** Normalise a piece name for matching — lowercase, letters and digits only. */
function normalize(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '')
}

/**
 * The label / collection tag the design gives the pieces that also exist in the
 * gallery import, keyed by normalised name (`Artorias` → `Knight Artorias`,
 * `2B` → `2B (YoRHa)`, `Lamp Master` → `LampMaster`).
 *
 * The design names several pieces the gallery doesn't have (Knight Survivor,
 * Morrigan, Casca, GameCon Canada Duo) — those are simply skipped.
 */
const PIECE_DETAILS: Record<string, {label: string; tag?: string}> = {
  namelesshero: {label: 'Silver Medal · Large Scale', tag: 'Collection'},
  beyondthewall: {label: 'Contest Diorama · Multi-Kit', tag: 'Archived'},
  '2b': {label: 'Display Model · 75mm'},
  kirby: {label: 'Artisan Objects · Set of 3'},
  highpriestess: {label: 'Display Model · 75mm', tag: 'Commission'},
  artorias: {label: 'Display Model · NMM & OSL', tag: 'Commission'},
  malenia: {label: 'Display Model · NMM Gold', tag: 'Commission'},
  lampmaster: {label: 'Display Model · Warm OSL', tag: 'Commission'},
}

/**
 * Fill `label` and `tag` on the gallery pieces the design names.
 *
 * The redesign's gallery cards carry a category/scale line and a collection tag.
 * Neither can be derived, so this writes the values the design specifies for the
 * pieces that exist in the gallery — by normalised name — and leaves every other
 * piece completely untouched for a later editorial pass. (`status` needs no
 * seeding: the card derives it from `sold`.)
 *
 * Idempotent: a field that already has a value is skipped, and a piece with no
 * design counterpart yields no patch, so re-runs are safe.
 *
 * Run (from `studio/`):
 *   npx sanity migration run gallery-piece-details                 # dry run
 *   npx sanity migration run gallery-piece-details --no-dry-run    # execute
 */
export default defineMigration({
  title: 'Fill label & collection tag on the gallery pieces the design names',
  documentTypes: ['galleryPiece'],
  async *migrate(
    documents: () => AsyncIterableIterator<SanityDocument>,
    _context: MigrationContext,
  ) {
    for await (const raw of documents()) {
      const piece = raw as unknown as GalleryPieceDoc
      const details = piece.name ? PIECE_DETAILS[normalize(piece.name)] : undefined
      if (!details) continue

      const changes: Array<[string, unknown]> = []
      if (!piece.label) changes.push(['label', details.label])
      if (!piece.tag && details.tag) changes.push(['tag', details.tag])

      if (changes.length) {
        yield patch(
          piece._id,
          changes.map(([path, value]) => at(path, set(value))),
        )
      }
    }
  },
})
