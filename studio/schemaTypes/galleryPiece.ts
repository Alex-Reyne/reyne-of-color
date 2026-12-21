import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * A gallery piece — its own document so each artwork is created, edited and
 * uploaded independently. Categories are references (one or more), so the picker
 * lists every category document (including ones added later); images are Sanity
 * image assets uploaded straight in Studio.
 *
 * Pieces are never ordered by hand: the gallery query sorts featured pieces
 * first, then available before sold, then newest (see `src/lib/sanity/gallery.ts`).
 */
export const galleryPiece = defineType({
  name: 'galleryPiece',
  title: 'Gallery Piece',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'galleryCategory'}]})],
      description: 'One or more categories. Order here sets the sort / preview priority.',
      validation: rule => rule.min(1),
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [defineArrayMember({type: 'image'})],
      description: 'Uploaded artwork. The first image is the card thumbnail.',
      validation: rule => rule.min(1),
    }),
    defineField({
      name: 'price',
      title: 'Price override (CAD)',
      type: 'number',
      description: 'Overrides the category default when set.',
    }),
    defineField({
      name: 'sold',
      title: 'Sold',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      description: 'Show this piece ahead of the rest in the gallery grid.',
      initialValue: false,
    }),
  ],
  preview: {
    select: {title: 'name', categories: 'categories', media: 'images.0'},
    prepare({title, categories, media}) {
      const count = Array.isArray(categories) ? categories.length : 0
      return {
        title: title || 'Untitled piece',
        subtitle: count ? `${count} categor${count === 1 ? 'y' : 'ies'}` : undefined,
        media,
      }
    },
  },
})
