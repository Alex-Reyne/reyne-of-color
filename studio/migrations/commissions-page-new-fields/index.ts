import {at, defineMigration, patch, set} from 'sanity/migrate'
import type {MigrationContext, SanityDocument} from 'sanity/migrate'

interface PricingTier {
  tier?: string
  icon?: string
  [key: string]: unknown
}

interface CommissionsPageDoc {
  _id: string
  heroTitleAccent?: string | null
  pricingTiers?: PricingTier[] | null
}

/** Tier name → the emblem key the pricing card renders. */
const TIER_ICONS: Record<string, string> = {
  'Tabletop Gaming': 'dice',
  'Artisanal Objects': 'gem',
  'Display Grade': 'brush',
}

/**
 * Fill the commissions page's new fields with the shipped copy.
 *
 * The redesign added an italic accent tail to the hero headline and an optional
 * emblem to each pricing tier. This writes `heroTitleAccent` and an `icon` per
 * tier (matched by name) — nothing else on the document is touched.
 *
 * Idempotent: a field that already has a value is skipped, so re-runs are safe.
 *
 * Run (from `studio/`):
 *   npx sanity migration run commissions-page-new-fields                 # dry run
 *   npx sanity migration run commissions-page-new-fields --no-dry-run    # execute
 */
export default defineMigration({
  title: 'Fill the commissions page’s new fields (hero accent, tier icons)',
  documentTypes: ['commissionsPage'],
  async *migrate(
    documents: () => AsyncIterableIterator<SanityDocument>,
    _context: MigrationContext,
  ) {
    for await (const raw of documents()) {
      const doc = raw as unknown as CommissionsPageDoc
      const changes: Array<[string, unknown]> = []

      if (!doc.heroTitleAccent) {
        changes.push(['heroTitleAccent', 'Services'])
      }

      const tiers = Array.isArray(doc.pricingTiers) ? doc.pricingTiers : []
      let tiersChanged = false
      const nextTiers = tiers.map(tier => {
        if (tier.icon) return tier
        const icon = tier.tier ? TIER_ICONS[tier.tier] : undefined
        if (!icon) return tier
        tiersChanged = true
        return {...tier, icon}
      })
      if (tiersChanged) {
        changes.push(['pricingTiers', nextTiers])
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
