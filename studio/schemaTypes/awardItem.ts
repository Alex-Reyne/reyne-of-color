import {defineField, defineType} from 'sanity'

/**
 * One award in the homepage Competition Record strip — a small emblem, an
 * uppercase label, a headline and a line of copy.
 */
export const awardItem = defineType({
  name: 'awardItem',
  title: 'Award',
  type: 'object',
  fields: [
    defineField({
      name: 'icon',
      title: 'Emblem',
      type: 'string',
      options: {
        list: [
          {title: 'Crown', value: 'crown'},
          {title: 'Crest', value: 'crest'},
          {title: 'Sparkles', value: 'sparkles'},
          {title: 'Gem', value: 'gem'},
        ],
        layout: 'radio',
      },
    }),
    defineField({name: 'label', title: 'Label', type: 'string'}),
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'copy', title: 'Copy', type: 'text', rows: 2}),
  ],
  preview: {
    select: {title: 'title', subtitle: 'label'},
  },
})
