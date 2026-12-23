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
    defineField({
      name: 'headCta',
      title: 'Section link',
      type: 'ctaLink',
      description: 'The “See Pricing & Details” link beside the headline.',
    }),
    defineField({name: 'scopeLabel', title: 'Scope card label', type: 'string'}),
    defineField({name: 'scopeNote', title: 'Scope note', type: 'text', rows: 3}),
    defineField({name: 'scopeFootnote', title: 'Scope footnote', type: 'text', rows: 2}),
    defineField({name: 'ctaLabel', title: 'CTA label', type: 'string'}),
    defineField({name: 'closingTitle', title: 'Closing title', type: 'string'}),
    defineField({name: 'closingCopy', title: 'Closing copy', type: 'text', rows: 3}),
    defineField({name: 'closingPrimary', title: 'Closing primary CTA', type: 'ctaLink'}),
    defineField({name: 'closingSecondary', title: 'Closing secondary CTA', type: 'ctaLink'}),
  ],
  preview: {
    select: {title: 'headline'},
  },
})
