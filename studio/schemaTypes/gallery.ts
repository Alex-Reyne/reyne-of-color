import {defineField, defineType} from 'sanity'

/**
 * Gallery — page-level metadata for `/gallery`.
 *
 * Categories and pieces are their own documents (`galleryCategory`,
 * `galleryPiece`); images live on each piece as Sanity assets. This singleton
 * holds only the page's copy, so it opens to a short, readable form rather than
 * a giant array.
 */
export const gallery = defineType({
  name: 'gallery',
  title: 'Gallery',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Gallery',
    }),
    defineField({
      name: 'searchPlaceholder',
      title: 'Search placeholder',
      type: 'string',
      initialValue: 'Search models…',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Gallery', subtitle: 'Page settings'}
    },
  },
})
