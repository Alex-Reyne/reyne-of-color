import {defineField, defineType} from 'sanity'

/** A standalone call-to-action button. */
export const ctaButton = defineType({
  name: 'ctaButton',
  title: 'Call to action',
  type: 'object',
  fields: [
    defineField({name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true}),
    defineField({
      name: 'variant',
      title: 'Style',
      type: 'string',
      options: {
        list: [
          {title: 'Primary (filled)', value: 'primary'},
          {title: 'Secondary (outline)', value: 'secondary'},
        ],
        layout: 'radio',
      },
      initialValue: 'primary',
    }),
    defineField({name: 'label', title: 'Label', type: 'string'}),
    defineField({name: 'href', title: 'Link', type: 'string'}),
  ],
  preview: {
    select: {title: 'label', subtitle: 'href'},
  },
})
