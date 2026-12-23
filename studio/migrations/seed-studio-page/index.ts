import {createOrReplace, defineMigration} from 'sanity/migrate'

/**
 * Seed the Studio Page singleton with the shipped copy.
 *
 * Writes the one `studioPage` document (`_id: 'studioPage'`) so the Studio opens
 * to the live page's copy instead of a blank form. Every field mirrors the
 * fallbacks in `src/app/studio/page.tsx`, so a fresh seed and an unseeded page
 * render identically.
 *
 * Image fields (`heroBackground`, `painterPortrait`, and each showcase card's
 * `image`) are intentionally left empty: the page then falls back to the shipped
 * `/public` artwork, and an editor uploads real media from the Studio rather
 * than a migration referencing a file the dataset cannot see.
 *
 * ⚠️ Idempotent but overwriting: a fixed id + `createOrReplace` means a re-run
 * resets the document to this snapshot. Run it once, before editors start work.
 *
 * Run (from `studio/`):
 *   npx sanity migration run seed-studio-page                 # dry run
 *   npx sanity migration run seed-studio-page --no-dry-run    # execute
 */
export default defineMigration({
  title: 'Seed the Studio Page singleton',
  documentTypes: ['studioPage'],
  async *migrate() {
    yield createOrReplace({
      _id: 'studioPage',
      _type: 'studioPage',

      /* ─── Hero ─── */
      heroEyebrow: 'About the Studio',
      heroTitle: 'The',
      heroTitleAccent: 'Studio',
      heroCopy:
        'Background, studio philosophy, and competition history — how Alexander Reyne approaches miniature painting.',

      /* ─── Story ─── */
      painterEyebrow: 'The Painter',
      painterName: 'Alexander Reyne',
      painterPortraitAlt: 'Nameless Hero — hand-painted competition miniature',
      storyQuote:
        '“Every model starts the same way: good prep, clear lighting decisions, and taking the time to get the transitions right.”',
      storyParagraphs: [
        'Reyne of Color is a solo miniature painting studio focused on one-off display pieces, competition entries, and small-batch tabletop projects. Rather than rushing through bulk army orders, every piece stays on the bench until the brushwork, basing, and finish hold up under close inspection.',
        'From non-metallic metals and object-source lighting to hand-sculpted bases and kitbashed dioramas, the goal is always the same: make the sculpt read cleanly from across the table and reward a closer look under studio light.',
      ],
      focusCards: [
        {
          _key: 'focus-display-contest',
          title: 'Display & Contest',
          label: 'Primary Focus',
          description:
            'Custom basing, NMM, and OSL built for showcase shelves and judged competition floors.',
        },
        {
          _key: 'focus-small-batches',
          title: 'Small Batches',
          label: 'Studio Workflow',
          description:
            'Taking on 1–5 figure projects at a time so each piece gets direct communication and dedicated bench hours.',
        },
      ],

      /* ─── Approach ─── */
      approachEyebrow: 'Studio Approach',
      approachTitle: 'Built for',
      approachTitleAccent: 'Close Inspection.',
      approachPillars: [
        {
          _key: 'pillar-prep-basing',
          icon: 'paintbrush',
          title: 'Clean Prep & Basing',
          description:
            'Mold lines cleared, gaps filled, and bases built from scratch with sculpted terrain, resin water, or cast elements.',
        },
        {
          _key: 'pillar-lighting-contrast',
          icon: 'flame',
          title: 'Lighting & Contrast',
          description:
            'Intentional value placement, non-metallic metals (NMM), and object-source lighting (OSL) that guide the eye.',
        },
        {
          _key: 'pillar-matte-finish',
          icon: 'shield',
          title: 'Matte Archival Finish',
          description:
            'Sealed in durable matte varnish so display pieces and tabletop characters hold up without unwanted shine.',
        },
      ],

      /* ─── Competition showcase ─── */
      competitionEyebrow: 'Exhibitions & Events',
      competitionTitle: 'Competition',
      competitionTitleAccent: 'Showcase',
      competitionCta: {label: 'Explore Commissions', href: '/commissions'},
      competitionFeatured: [
        {
          _key: 'featured-game-con-canada',
          alt: 'Display-grade painted miniatures alongside Game Con Canada competition medals',
          badgeLabel: '2026',
          label: 'Display & Contest',
          title: 'Game Con Canada — Display & Competition Entries',
          description:
            'Display-grade entries painted for the competition floor, including Nameless Hero and custom-based showcase pieces.',
        },
        {
          _key: 'featured-reds-choice',
          alt: 'Hand-painted display miniature shown beside a competition medal',
          badgeLabel: 'Competition Award',
          label: 'Medal Winner',
          title: 'Red’s Choice Award — Morrigan',
          description:
            'Single-figure competition entry awarded the Red’s Choice medal for brushwork, colour harmony, and finish.',
        },
      ],
      competitionShowcase: [
        {
          _key: 'showcase-spooky-spectacular',
          alt: 'Beyond The Wall competition diorama with hand-sculpted terrain and resin water',
          badgeLabel: 'Red Claw Gaming · 2025',
          title: 'Spooky Spectacular — Beyond The Wall',
          description: 'Multi-kit diorama with hand-sculpted terrain and resin water.',
        },
        {
          _key: 'showcase-casca-bust',
          alt: 'Hand-painted Casca bust with warm amber light and cool steel-blue NMM shadows',
          badgeLabel: 'In-House Studio',
          title: 'Display Busts & Sculpted Dioramas',
          description: 'Custom 3D prints, busts, and cast pieces built around NMM and OSL.',
        },
        {
          _key: 'showcase-keycaps',
          alt: 'Hand-painted Kirby artisan mechanical keycaps on a dark slate backdrop',
          badgeLabel: 'Tabletop to Display',
          title: 'Artisan Keycaps & Small Batches',
          description: 'Hand-painted mechanical keycaps and 1–5 figure commission runs.',
        },
      ],

      /* ─── Closing CTA ─── */
      ctaEyebrow: 'Next Step',
      ctaTitle: 'Have a piece in mind?',
      ctaCopy:
        'Commissions are open for single heroes, display models, and custom objects. Browse finished work in the gallery or check rates to start a brief.',
      ctaPrimary: {label: 'Explore Commissions', href: '/commissions'},
      ctaSecondary: {label: 'Open Gallery', href: '/gallery'},
    })
  },
})
