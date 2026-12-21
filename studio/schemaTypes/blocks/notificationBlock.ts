import {defineField, defineType} from 'sanity'

/** A standalone note / aside. */
export const notificationBlock = defineType({
  name: 'notificationBlock',
  title: 'Note',
  type: 'object',
  fields: [
    defineField({name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true}),
    defineField({name: 'label', title: 'Label', type: 'string'}),
    defineField({name: 'text', title: 'Note', type: 'text', rows: 3}),
  ],
  preview: {
    select: {title: 'label', subtitle: 'text'},
  },
})
