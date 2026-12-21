import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'

/**
 * A gallery filter category — its own document so pieces can reference it and
 * new categories appear automatically in every piece's category dropdown.
 *
 * `key` is the stable filter id the app matches against; `label` is the chip
 * text. Chip order is set by dragging in the Studio list (`orderRank`); `price`
 * is the fallback price for pieces that have no override of their own.
 */
export const galleryCategory = defineType({
  name: 'galleryCategory',
  title: 'Gallery Category',
  type: 'document',
  fields: [
    defineField({
      name: 'key',
      title: 'Key',
      type: 'string',
      description: 'Stable id pieces point at — lowercase, no spaces, e.g. `dnd-minis`.',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Chip text shown in the gallery filter.',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Default price (CAD)',
      type: 'number',
      description: 'Used when a piece has no price of its own.',
    }),
    // Drag-and-drop order — keeps the chip order in sync with the Studio list.
    orderRankField({type: 'galleryCategory'}),
  ],
  orderings: [orderRankOrdering],
  preview: {
    select: {title: 'label', subtitle: 'key'},
  },
})
