import {defineField, defineType} from 'sanity'

/** One node in the Commissions process timeline. */
export const processStep = defineType({
  name: 'processStep',
  title: 'Process step',
  type: 'object',
  fields: [
    defineField({
      name: 'step',
      title: 'Step number',
      type: 'string',
      description: 'Two digits, e.g. 01. Shown in the timeline badge.',
    }),
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'copy', title: 'Copy', type: 'text', rows: 2}),
  ],
  preview: {
    select: {title: 'title', subtitle: 'step'},
  },
})
