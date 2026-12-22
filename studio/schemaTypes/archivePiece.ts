import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * One piece in the archive — a grid card and its build-notes case study.
 *
 * Its own document, so each piece is created, edited and uploaded independently
 * in the Archive Pieces library, then added to the Archive Page and dragged into
 * order there. The card shows `mainImage` with an optional `badge` and the
 * `title` / `meta` line; pressing it opens the case-study modal, which renders
 * `tag`, `title`, `description`, `quote`, `notes` and the image stack
 * (`mainImage` plus `detailImages`). The modal numeral is derived from the
 * piece's position on the page, so it never drifts from what is shown.
 *
 * `mainImage` / `detailImages` are Sanity assets; `fallbackImage` /
 * `fallbackDetailImages` are shipped `/public` paths used until an editor uploads
 * real media, so a card never renders empty.
 */
export const archivePiece = defineType({
  name: 'archivePiece',
  title: 'Archive piece',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'tag',
      title: 'Case-study tag',
      type: 'string',
      description: 'Shown beside the numeral in the modal header, e.g. “SPOOKY SPECTACULAR · 2025”.',
    }),
    defineField({
      name: 'badge',
      title: 'Card badge',
      type: 'string',
      description: 'Optional category pill on the grid card. Leave empty to hide it.',
    }),
    defineField({
      name: 'meta',
      title: 'Card meta',
      type: 'string',
      description: 'Short line under the title on the grid card.',
    }),
    defineField({
      name: 'size',
      title: 'Grid size',
      type: 'string',
      options: {
        list: [
          {title: 'Feature (large, 2×2)', value: 'feature'},
          {title: 'Square', value: 'square'},
          {title: 'Portrait', value: 'portrait'},
          {title: 'Wide', value: 'wide'},
          {title: 'Landscape', value: 'landscape'},
        ],
        layout: 'radio',
      },
      initialValue: 'square',
      description: 'How the card spans the archive grid.',
    }),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
    defineField({
      name: 'quote',
      title: 'Pull quote',
      type: 'text',
      rows: 3,
      description: 'Rendered italic at the left of the case study.',
    }),
    defineField({
      name: 'notes',
      title: 'Build notes',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      description: 'One note per line — the bullet list in the case study.',
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {hotspot: true},
      description: 'Card artwork and the lead photo in the modal.',
    }),
    defineField({
      name: 'mainImageAlt',
      title: 'Main image alt text',
      type: 'string',
    }),
    defineField({
      name: 'fallbackImage',
      title: 'Fallback image path',
      type: 'string',
      description:
        'Shipped /public artwork shown until you upload a main image, e.g. /kirby-feature-image.jpg.',
    }),
    defineField({
      name: 'detailImages',
      title: 'Detail images',
      type: 'array',
      of: [defineArrayMember({type: 'archiveImage'})],
      description: 'Extra crops stacked beneath the main photo in the modal.',
    }),
    defineField({
      name: 'fallbackDetailImages',
      title: 'Fallback detail images',
      type: 'array',
      of: [defineArrayMember({type: 'archiveFallbackImage'})],
      description: 'Shipped /public crops shown until you upload detail images.',
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'tag', media: 'mainImage'},
  },
})
