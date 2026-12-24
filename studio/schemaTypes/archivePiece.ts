import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * One piece in the archive — a grid card and its build-notes case study.
 *
 * Its own document, so each piece is created, edited and uploaded independently
 * in the Archive Pieces library, then added to the Archive Page and dragged into
 * order there. The card shows `mainImage` with an optional `badge` and the
 * `title` / `meta` line; pressing it opens the case-study modal, which renders
 * `tag`, `title`, `description`, `paragraphs`, `quote`, `notes` and the image stack
 * (`mainImage` plus `detailImages`). The modal numeral is derived from the
 * piece's position on the page, so it never drifts from what is shown.
 *
 * Uploads (`mainImage` / `detailImages`) are Sanity assets. The fields under the
 * **Shipped fallbacks** group are `/public` paths used only until an editor
 * uploads real media, so a card never renders empty.
 */
export const archivePiece = defineType({
  name: 'archivePiece',
  title: 'Archive piece',
  type: 'document',
  fieldsets: [
    {name: 'content', title: 'Card & case study', options: {collapsible: false}},
    {name: 'artwork', title: 'Artwork (uploads)', options: {collapsible: false}},
    {
      name: 'fallbacks',
      title: 'Shipped fallbacks',
      options: {collapsible: true, collapsed: true},
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      fieldset: 'content',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'tag',
      title: 'Case-study tag',
      type: 'string',
      fieldset: 'content',
      description: 'Shown beside the numeral in the modal header, e.g. “SPOOKY SPECTACULAR · 2025”.',
    }),
    defineField({
      name: 'badge',
      title: 'Card badge',
      type: 'string',
      fieldset: 'content',
      description: 'Optional category pill on the grid card. Leave empty to hide it.',
    }),
    defineField({
      name: 'meta',
      title: 'Card meta',
      type: 'string',
      fieldset: 'content',
      description: 'Short line under the title on the grid card.',
    }),
    defineField({
      name: 'size',
      title: 'Grid size',
      type: 'string',
      fieldset: 'content',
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
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      fieldset: 'content',
    }),
    defineField({
      name: 'paragraphs',
      title: 'Extra paragraphs',
      type: 'array',
      fieldset: 'content',
      of: [defineArrayMember({type: 'text', rows: 6})],
      description:
        'Additional paragraphs shown under the description in the case study. One paragraph per entry.',
    }),
    defineField({
      name: 'quote',
      title: 'Pull quote',
      type: 'text',
      rows: 3,
      fieldset: 'content',
      description: 'Rendered italic at the left of the case study.',
    }),
    defineField({
      name: 'notes',
      title: 'Build notes',
      type: 'array',
      fieldset: 'content',
      of: [defineArrayMember({type: 'string'})],
      description: 'One note per line — the bullet list in the case study.',
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      fieldset: 'artwork',
      options: {hotspot: true},
      description: 'Upload the card artwork and the lead photo in the modal.',
    }),
    defineField({
      name: 'mainImageAlt',
      title: 'Main image alt text',
      type: 'string',
      fieldset: 'artwork',
    }),
    defineField({
      name: 'detailImages',
      title: 'Detail images',
      type: 'array',
      fieldset: 'artwork',
      of: [defineArrayMember({type: 'archiveImage'})],
      description: 'Extra crops stacked beneath the main photo in the modal.',
    }),
    defineField({
      name: 'fallbackImage',
      title: 'Fallback image path (shipped)',
      type: 'string',
      fieldset: 'fallbacks',
      description:
        'Shipped /public artwork shown only until you upload a Main image above, e.g. /kirby-feature-image.jpg.',
    }),
    defineField({
      name: 'fallbackDetailImages',
      title: 'Fallback detail images (shipped)',
      type: 'array',
      fieldset: 'fallbacks',
      of: [defineArrayMember({type: 'archiveFallbackImage'})],
      description: 'Shipped /public crops shown only until you upload Detail images above.',
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'tag', media: 'mainImage'},
  },
})
