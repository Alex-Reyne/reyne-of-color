import {defineField, defineType} from 'sanity'

/** One bullet in the Commissions request checklist — a bold label plus its detail. */
export const checklistItem = defineType({
  name: 'checklistItem',
  title: 'Checklist item',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string'}),
    defineField({name: 'detail', title: 'Detail', type: 'text', rows: 2}),
  ],
  preview: {
    select: {title: 'label', subtitle: 'detail'},
  },
})
