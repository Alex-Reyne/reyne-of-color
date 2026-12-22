import {defineField, defineType} from 'sanity'

/**
 * A framed archive photo — the uploaded artwork plus its alt text.
 *
 * Reused by the case-study detail stack. The artwork is a Sanity image asset, so
 * an editor swaps a photo without a code change; the page falls back to shipped
 * `/public` artwork when the field is empty.
 */
export const archiveImage = defineType({
  name: 'archiveImage',
  title: 'Archive image',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      description: 'Upload the photo. Falls back to the shipped artwork when empty.',
    }),
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describe the artwork for screen readers.',
    }),
  ],
  preview: {
    select: {title: 'alt', media: 'image'},
    prepare({title, media}) {
      return {title: title || 'Archive image', media}
    },
  },
})
