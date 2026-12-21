import {defineField, defineType} from 'sanity'

/** A standalone eyebrow / headline / copy band. */
export const sectionHead = defineType({
  name: 'sectionHead',
  title: 'Section heading',
  type: 'object',
  fields: [
    defineField({name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true}),
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'headline', title: 'Headline', type: 'string'}),
    defineField({name: 'copy', title: 'Copy', type: 'text', rows: 2}),
  ],
  preview: {
    select: {title: 'headline', subtitle: 'eyebrow'},
  },
})
