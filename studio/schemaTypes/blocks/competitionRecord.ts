import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * The homepage's "Judged & Awarded" strip — a row of awards plus a link to the
 * full showcase. Its own block so an editor can add, reorder or drop it like any
 * other band.
 */
export const competitionRecord = defineType({
  name: 'competitionRecord',
  title: 'Competition Record',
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
    defineField({
      name: 'ctaLabel',
      title: 'Link label',
      type: 'string',
      description: 'The “View Full Showcase” link beside the headline.',
    }),
    defineField({
      name: 'ctaHref',
      title: 'Link destination',
      type: 'string',
      description: 'Defaults to /studio when empty.',
    }),
    defineField({
      name: 'awards',
      title: 'Awards',
      type: 'array',
      of: [defineArrayMember({type: 'awardItem'})],
      validation: rule => rule.max(3),
    }),
  ],
  preview: {
    select: {title: 'headline'},
  },
})
