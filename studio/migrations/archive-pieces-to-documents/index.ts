import {createClient} from '@sanity/client'
import {createIfNotExists, createOrReplace, defineMigration, patch} from 'sanity/migrate'
import type {MigrationContext} from 'sanity/migrate'

/* ─── helpers ─── */

/** The one archive-page document that used to hold the pieces inline. */
const PAGE_ID = 'archivePage'

/** One piece's content as it arrives from the old embedded array or the shipped set. */
interface PieceContent {
  title: string
  tag?: string
  badge?: string
  meta?: string
  size?: string
  description?: string
  quote?: string
  notes?: string[]
  mainImage?: unknown
  mainImageAlt?: string
  detailImages?: unknown[]
  fallbackImage?: string
  fallbackDetailImages?: {path: string; alt?: string}[]
}

/** The archive-page document as the raw perspective returns it. */
interface RawArchivePage {
  _id: string
  pieces?: (PieceContent & {_key?: string; _type?: string})[] | null
}

/**
 * A real read client built from the migration runner's credentials.
 *
 * The runner's `context.client` is a Proxy whose reads detach `this` and break
 * private-field access, so — like the gallery import and bulk-publish — we build
 * our own client from the runner's config instead.
 */
function readClient(context: MigrationContext) {
  const config = context.client.config() as unknown as {
    projectId?: string
    dataset?: string
    apiVersion?: string
    token?: string
  }
  const token = config.token ?? process.env.SANITY_AUTH_TOKEN
  if (!config.projectId || !config.dataset || !token) {
    throw new Error('Missing Sanity credentials — run `sanity login` first.')
  }
  return createClient({
    projectId: config.projectId,
    dataset: config.dataset,
    apiVersion: config.apiVersion ?? '2024-01-29',
    token,
    useCdn: false,
  })
}

/** Lowercase, hyphenated, dot-free — safe to use inside a document id. */
function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * The nine shipped pieces, used when the singleton has no inline pieces to
 * convert. Every field mirrors the fallbacks in `src/app/archive/page.tsx`, and
 * each `mainImageUrl` / `detailImages` path is carried across as the piece's
 * `fallbackImage` / `fallbackDetailImages` so no card loses its artwork.
 */
const SHIPPED_PIECES: PieceContent[] = [
  {
    title: 'Beyond The Wall',
    tag: 'Spooky Spectacular · 2025',
    badge: 'Spooky Spectacular · 2025',
    meta: 'Multi-kit diorama · Hand-sculpted mud & resin water',
    size: 'feature',
    description:
      'I combined multiple 3D-printed and cast models with a hand-sculpted base to build this piece for the 2025 Spooky Spectacular contest at Red Claw Gaming.',
    quote:
      '“Combining different kits and sculpting the terrain from scratch lets you stage a scene that doesn’t exist out of the box.”',
    notes: [
      'Multi-kit 3D print & cast assembly',
      'Hand-sculpted mud base & resin water',
      'Gloss wet-effect glazes & warm OSL',
    ],
    fallbackImage: '/beyond-the-wall-case-study.jpg',
    fallbackDetailImages: [
      {
        path: '/gamecon-images/competition-models/Beyond-The-Wall/AMCP9201.jpg',
        alt: 'Close-up of the kneeling warrior clutching a glowing vial',
      },
      {
        path: '/gamecon-images/competition-models/Beyond-The-Wall/AMCP9205.jpg',
        alt: 'Macro detail of the beast’s clawed hand and weathered flesh glazing',
      },
    ],
  },
  {
    title: 'Malenia, Blade of Miquella',
    tag: 'Elden Ring · Display Piece',
    meta: 'Crimson wing glazing · Gilded NMM',
    size: 'square',
    description:
      'Built around layered crimson glazes on the wings and warm-to-cool gilded non-metallic metal across the prosthetic arm and blade.',
    quote:
      '“Large wings only read well up close if every feather cluster has its own value separation.”',
    notes: [
      'Layered crimson & burgundy wing glazing',
      'Gilded NMM prosthetic arm & hilt',
      'Custom rot-flower & butterfly basing',
    ],
    fallbackImage: '/gamecon-images/competition-models/Divine-Victory/AMCP3016-2.jpg',
  },
  {
    title: 'The High Priestess',
    tag: 'Competition Entry',
    meta: 'Competition entry · Silk & gold',
    size: 'square',
    description:
      'A display-grade character study focused on deep crimson silk folds, ivory skin transitions, and high-contrast gold trim.',
    quote:
      '“Rich reds fall flat fast unless the shadows are pushed into cool plum and the highlights stay controlled.”',
    notes: [
      'Deep crimson silk & velvet shading',
      'Warm gold NMM filigree & staff',
      'Clean studio plinth presentation',
    ],
    fallbackImage: '/high-priestess.jpg',
  },
  {
    title: 'Kirby Artisan Keycaps',
    tag: 'Artisan Keycaps',
    size: 'wide',
    description:
      'A small-batch set of hand-painted mechanical keycaps finished in durable matte varnish for daily desk use without losing soft pastel blends.',
    quote:
      '“Small-scale caps need crisp edge separation so the expressions stay readable at keyboard distance.”',
    notes: [
      'Airbrushed & hand-blended pastel gradients',
      'Fine-line facial & accessory detailing',
      'Durable matte archival clearcoat',
    ],
    fallbackImage: '/kirby-feature-image.jpg',
  },
  {
    title: 'Morrigan',
    tag: 'Red’s Choice Award',
    badge: 'Red’s Choice',
    meta: 'Competition entry · Red’s Choice award',
    size: 'portrait',
    description:
      'Painted as a single-figure competition entry and awarded the Red’s Choice medal, pairing cool slate feathers with warm leather and skin tones.',
    quote:
      '“Balancing cool shadow tones against warm skin and leather gives a single figure presence on the contest table.”',
    notes: [
      'Awarded Red’s Choice competition medal',
      'Feathered shoulder & crow contrast',
      'Custom forest floor display plinth',
    ],
    fallbackImage: '/gamecon-images/competition-models/Forever-Mine/AMCP5458.jpg',
  },
  {
    title: 'Casca',
    tag: 'Contest Bust',
    badge: 'Contest Bust',
    meta: 'Display bust · Warm vs. cool NMM',
    size: 'portrait',
    description:
      'A directional lighting study on a display bust, pitting warm amber key light against cool steel-blue NMM reflections across the armor.',
    quote:
      '“Two competing light temperatures let the armor and cloak separate cleanly without relying on heavy outlines.”',
    notes: [
      'Warm amber vs. cool blue-teal NMM',
      'Textured crimson cloak highlights',
      'Matte skin & hair value control',
    ],
    fallbackImage: '/contest-models/Casca/Completed/casca-bust-front.jpg',
  },
  {
    title: 'Knight Survivor',
    tag: 'Contest Entry',
    badge: 'Contest Entry',
    meta: 'Competition model · Blue OSL & cloak',
    size: 'portrait',
    description:
      'Painted for competition with an oversized steel greatsword, weathered crimson cloak, and cool blue object-source lighting rising from the base flames.',
    quote:
      '“Ground-up OSL works best when the upper armor still respects the overhead key light.”',
    notes: [
      'Steel NMM greatsword & armor plates',
      'Blue OSL from sculpted base flames',
      'Weathered crimson cloak & leather straps',
    ],
    fallbackImage: '/gamecon-images/competition-models/Ork-Commando/AMCP6283.jpg',
  },
  {
    title: 'Game Con Canada 2026',
    tag: 'Game Con Canada · 2026',
    badge: 'Game Con Canada · 2026',
    meta: 'Competition floor · Nameless Hero & display entries',
    size: 'landscape',
    description:
      'Display-grade entries painted for the competition floor, including Nameless Hero and custom-based display pieces built to hold up under judges’ lamps.',
    quote:
      '“Competition judging comes down to clean blends, readable contrast, and whether every surface looks intentional up close.”',
    notes: [
      'Nameless Hero torchlight OSL & ruin base',
      'Multi-entry competition floor showcase',
      'Built for close-range judged inspection',
    ],
    fallbackImage: '/display-feature-image.jpg',
    fallbackDetailImages: [
      {
        path: '/gamecon-images/competition-models/Nameless-Hero/AMCP7757.jpg',
        alt: 'Nameless Hero holding a flaming torch atop ruined stonework',
      },
    ],
  },
  {
    title: '2B (YoRHa)',
    tag: 'Display Model',
    badge: 'Display Model',
    meta: 'Display model · Monochrome fabric & steel',
    size: 'landscape',
    description:
      'A monochrome study in black velvet, crisp white hair, and cool steel NMM set against a weathered stone plinth.',
    quote:
      '“Painting black and white without looking flat means building warmth into the shadows and cool light into the edges.”',
    notes: [
      'Matte black fabric & lace contrast',
      'Cool steel NMM sword & gauntlets',
      'Hand-weathered stone plinth base',
    ],
    fallbackImage: '/2b-feature-image.jpg',
  },
]

/* ─── migration ─── */

/**
 * Move the archive pieces out of the page's inline array and into their own
 * `archivePiece` documents, then point the page at them.
 *
 * - Reads the one `archivePage` document with `perspective: 'raw'` and takes its
 *   inline `pieces[]`. If the singleton has none (never seeded), the nine shipped
 *   pieces are used instead, so the grid is never left empty.
 * - Creates one dot-free-ID document per piece (`archive-piece-<slug>`) carrying
 *   every field — including any uploaded image assets — so each piece can be
 *   edited on its own in the Archive Pieces library.
 * - Attaches the shipped `/public` paths as `fallbackImage` /
 *   `fallbackDetailImages`, so a piece without an uploaded asset still shows its
 *   artwork.
 * - Replaces the singleton's inline `pieces` with an ordered array of references
 *   to the new documents, so the Archive Page opens already populated and in the
 *   old order.
 *
 * ⚠️ Run this AFTER `seed-archive-page` (that seeder replaces the whole page
 * document). Idempotent but overwriting: deterministic ids + `createOrReplace`
 * mean a re-run resets each piece to this snapshot.
 *
 * Run (from `studio/`):
 *   npx sanity migration run archive-pieces-to-documents               # dry run
 *   npx sanity migration run archive-pieces-to-documents --no-dry-run  # execute
 */
export default defineMigration({
  title: 'Move archive pieces into their own documents',
  documentTypes: ['archivePage', 'archivePiece'],
  async *migrate(_documents, context) {
    const client = readClient(context)
    const page = await client.fetch<RawArchivePage | null>(
      `*[_id == $id][0]`,
      {id: PAGE_ID},
      {perspective: 'raw'},
    )

    // Prefer whatever the editor already had inline; otherwise seed the shipped set.
    const embedded = (page?.pieces ?? []).filter(Boolean)
    const source = embedded.length > 0 ? embedded : SHIPPED_PIECES

    const shippedByTitle = new Map(SHIPPED_PIECES.map(piece => [piece.title, piece]))

    const refs: {_key: string; _type: 'reference'; _ref: string}[] = []

    const seen = new Set<string>()
    for (const [index, piece] of source.entries()) {
      const title = piece.title ?? `Archive piece ${index + 1}`
      // Titles are unique in practice; the index keeps ids collision-free anyway.
      let id = `archive-piece-${slugify(title)}`
      if (seen.has(id)) id = `${id}-${index + 1}`
      seen.add(id)

      const shipped = shippedByTitle.get(title)
      const fallbackImage = piece.fallbackImage ?? shipped?.fallbackImage
      const fallbackDetailImages = piece.fallbackDetailImages ?? shipped?.fallbackDetailImages

      yield createOrReplace({
        _id: id,
        _type: 'archivePiece',
        title,
        ...(piece.tag ? {tag: piece.tag} : {}),
        ...(piece.badge ? {badge: piece.badge} : {}),
        ...(piece.meta ? {meta: piece.meta} : {}),
        size: piece.size ?? 'square',
        ...(piece.description ? {description: piece.description} : {}),
        ...(piece.quote ? {quote: piece.quote} : {}),
        ...(piece.notes?.length ? {notes: piece.notes} : {}),
        // Uploaded assets (if any) carry over verbatim; the shipped /public paths
        // ride along as the fallback so no card loses its artwork.
        ...(piece.mainImage ? {mainImage: piece.mainImage} : {}),
        ...(piece.mainImageAlt ? {mainImageAlt: piece.mainImageAlt} : {}),
        ...(piece.detailImages?.length ? {detailImages: piece.detailImages} : {}),
        ...(fallbackImage ? {fallbackImage} : {}),
        ...(fallbackDetailImages?.length ? {fallbackDetailImages} : {}),
      })

      refs.push({_key: `piece-${index}`, _type: 'reference', _ref: id})
    }

    // The page adds pieces as references — set them in the old array order.
    yield createIfNotExists({_id: PAGE_ID, _type: 'archivePage'})
    yield patch(PAGE_ID).set({pieces: refs})
  },
})

