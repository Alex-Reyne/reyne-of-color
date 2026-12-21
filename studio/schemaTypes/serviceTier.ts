import {defineField, defineType} from 'sanity'

/**
 * One service tier — shared by the Commissions band and the Feature cards block,
 * so both render the same shape from one definition.
 */
export const serviceTier = defineType({
  name: 'serviceTier',
  title: 'Service tier',
  type: 'object',
  fields: [
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      options: {
        list: [
          {title: 'Potion', value: 'potion'},
          {title: 'Brush', value: 'brush'},
          {title: 'D20', value: 'dice'},
        ],
        layout: 'radio',
      },
    }),
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
    defineField({name: 'startingPrice', title: 'Starting price', type: 'string'}),
  ],
  preview: {
    select: {title: 'title', subtitle: 'startingPrice'},
  },
})
