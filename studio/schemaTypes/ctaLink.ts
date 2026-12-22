import {defineField, defineType} from 'sanity'

/**
 * A label + destination pair — one CTA.
 *
 * Shared by the homepage hero and the commissions page (hero and request
 * bands). Leaving `href` empty keeps the page's built-in action, so a CTA that
 * only scrolls to a section needs no link at all.
 */
export const ctaLink = defineType({
  name: 'ctaLink',
  title: 'CTA link',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string'}),
    defineField({
      name: 'href',
      title: 'Link',
      type: 'string',
      description:
        'Leave empty to use the page’s built-in action (e.g. jump to the request form or rates).',
    }),
  ],
  preview: {
    select: {title: 'label', subtitle: 'href'},
  },
})
