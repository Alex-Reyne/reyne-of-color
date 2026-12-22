import {createOrReplace, defineMigration} from 'sanity/migrate'

/**
 * Seed the Commissions Page singleton with the shipped copy.
 *
 * Writes the one `commissionsPage` document (`_id: 'commissionsPage'`) so the
 * Studio opens to the live page's copy instead of a blank form. Every field
 * mirrors the fallbacks in `src/app/commissions/CommissionsClient.tsx`, so a
 * fresh seed and an unseeded page render identically.
 *
 * Array items carry stable `_key`s so re-runs keep the same keys. Both CTAs
 * with no `href` (the hero primary and the request primary) intentionally omit
 * it, which is what preserves the scroll-to-request and copy-email behaviours.
 *
 * ⚠️ Idempotent but overwriting: a fixed id + `createOrReplace` means a re-run
 * resets the document to this snapshot. Run it once, before editors start work.
 *
 * Run (from `studio/`):
 *   npx sanity migration run seed-commissions-page                 # dry run
 *   npx sanity migration run seed-commissions-page --no-dry-run    # execute
 */
export default defineMigration({
  title: 'Seed the Commissions Page singleton',
  documentTypes: ['commissionsPage'],
  async *migrate() {
    yield createOrReplace({
      _id: 'commissionsPage',
      _type: 'commissionsPage',

      /* ─── Hero ─── */
      heroEyebrow: 'Commissions',
      heroTitle: 'Custom Painting Services',
      heroCopy:
        'Miniatures, display pieces, and collector objects painted to order. Check rates and scope before sending your brief.',
      // No href → keeps the page's scroll-to-request behaviour.
      heroPrimaryCta: {label: 'Start Your Request'},
      // No href → keeps the page's smooth-scroll-to-rates behaviour.
      heroSecondaryCta: {label: 'Jump to Rates'},

      /* ─── Pricing ─── */
      pricingEyebrow: 'Investment',
      pricingTitle: 'Starting prices',
      pricingCopy: 'Final quotes depend on scale, prep work, and finish level.',
      pricingTiers: [
        {
          _key: 'tier-tabletop-gaming',
          tier: 'Tabletop Gaming',
          price: '$50',
          detail:
            'Single heroes, characters, and RPG figures painted to a crisp, table-ready standard.',
        },
        {
          _key: 'tier-artisanal-objects',
          tier: 'Artisanal Objects',
          price: '$75',
          detail: 'Dice jails, terrain, custom keycaps, and painted desk buddies or chibi models.',
        },
        {
          _key: 'tier-display-grade',
          tier: 'Display Grade',
          price: '$200',
          detail: 'Showcase and competition pieces featuring NMM, OSL, and custom basing.',
        },
      ],
      pricingNote:
        'Every commission includes a firm quote before painting begins, with a 50% deposit to lock your slot. If I print or source the model for you, that cost is rolled into the quote. Prices are starting estimates in CAD.',

      /* ─── Scope ─── */
      scopeEyebrow: 'Project Scope',
      scopeTitle: 'What I take on',
      scopeCopy:
        'The studio works in small batches so every piece gets the time it deserves — which means some briefs are a better fit than others.',
      scopeAccepted: [
        'One-off display pieces and small collections (1–5 figures)',
        'Tabletop heroes, bosses, and custom TTRPG characters',
        'Dice jails, terrain, custom keycaps, and desk buddies or chibi models',
        'Repaints (by request)',
        'In-house 3D printing, retail sourcing (e.g. Warhammer), or models you ship/drop off',
      ],
      scopeDeclined: [
        'Full army commissions or bulk batch painting',
        'Rush deadlines under two weeks',
      ],

      /* ─── Process ─── */
      processEyebrow: 'How It Works',
      processTitle: 'From brief to finished piece',
      processCopy:
        'Five steps, no surprises. You approve the quote before any paint touches the model.',
      processSteps: [
        {
          _key: 'step-01',
          step: '01',
          title: 'Inquiry',
          copy: 'Share your model—3D printed, sourced for you, or yours to ship/drop off—plus target finish.',
        },
        {
          _key: 'step-02',
          step: '02',
          title: 'Consultation',
          copy: 'We align on palette, basing, and timeline.',
        },
        {
          _key: 'step-03',
          step: '03',
          title: 'Quote',
          copy: 'Approve the final quote and pay a 50% deposit to lock your slot.',
        },
        {
          _key: 'step-04',
          step: '04',
          title: 'Creation',
          copy: 'Email updates on start and milestones; finished photos before shipping only if you want them.',
        },
        {
          _key: 'step-05',
          step: '05',
          title: 'Delivery',
          copy: 'Optional final-piece review, protective packing, and tracked shipping.',
        },
      ],

      /* ─── Request CTA ─── */
      ctaTitle: 'Ready to begin your project?',
      ctaCopy:
        'Send a quick note with a few details and I’ll reply with availability and a tailored quote.',
      // No href → keeps the copy-email trigger.
      ctaPrimary: {label: 'Request a Commission'},
      ctaSecondary: {label: 'Browse the Gallery', href: '/gallery'},
      ctaChecklistLabel: 'What to include',
      ctaChecklist: [
        {
          _key: 'item-model-source',
          label: 'Model source',
          detail: 'in-house 3D print, retail sourcing (e.g. Warhammer), or ship/drop-off',
        },
        {
          _key: 'item-tier-look',
          label: 'Tier & look',
          detail: 'Tabletop, Artisanal, or Display Grade + reference/palette links',
        },
        {
          _key: 'item-timeline-city',
          label: 'Timeline & city',
          detail: 'target deadline (2+ weeks out) and shipping city',
        },
      ],
    })
  },
})
