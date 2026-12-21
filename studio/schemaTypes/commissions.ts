import {defineArrayMember, defineField, defineType} from 'sanity'

/** The three-tier custom painting teaser, the scope note and the closing CTA. */
export const commissions = defineType({
  name: 'commissions',
  title: 'Commissions',
  type: 'object',
  fields: [
    defineField({
      name: 'enabled',
      title: 'Visible',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'headline', title: 'Headline', type: 'string'}),
    defineField({name: 'intro', title: 'Intro copy', type: 'text', rows: 2}),
    defineField({
      name: 'serviceTiers',
      title: 'Service tiers',
      type: 'array',
      of: [defineArrayMember({type: 'serviceTier'})],
      validation: rule => rule.max(3),
    }),
    defineField({name: 'pricingNote', title: 'Pricing note', type: 'text', rows: 4}),
    defineField({name: 'scopeNote', title: 'Scope note', type: 'text', rows: 3}),
    defineField({name: 'ctaLabel', title: 'CTA label', type: 'string'}),
  ],
  preview: {
    select: {title: 'headline'},
  },
})
