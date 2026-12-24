import {defineField, defineType} from 'sanity'

/**
 * A shipped archive crop — a `/public` image path plus its alt text.
 *
 * The string-path twin of `archiveImage`: used for a piece's fallback detail
 * stack so it keeps its shipped artwork until an editor uploads real assets. The
 * page resolves an uploaded `detailImages` entry first, then this.
 */
export const archiveFallbackImage = defineType({
  name: 'archiveFallbackImage',
  title: 'Fallback image (shipped)',
  type: 'object',
  fields: [
    defineField({
      name: 'path',
      title: 'Image path (shipped)',
      type: 'string',
      description:
        'Shipped /public path shown only until you upload a Detail image, e.g. /gamecon-images/competition-models/Beyond-The-Wall/AMCP9201.jpg.',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describe the artwork for screen readers.',
    }),
  ],
  preview: {
    select: {title: 'alt', subtitle: 'path'},
    prepare({title, subtitle}) {
      return {title: title || 'Fallback image', subtitle}
    },
  },
})
