import {defineField, defineType} from 'sanity'

/** One starting-price card in the Commissions pricing grid. */
export const pricingTier = defineType({
  name: 'pricingTier',
  title: 'Pricing tier',
  type: 'object',
  fields: [
    defineField({name: 'tier', title: 'Tier name', type: 'string'}),
    defineField({
      name: 'price',
      title: 'Starting price',
      type: 'string',
      description: 'Shown large under the tier name — e.g. $50.',
    }),
    defineField({name: 'detail', title: 'Detail', type: 'text', rows: 2}),
  ],
  preview: {
    select: {title: 'tier', subtitle: 'price'},
  },
})
