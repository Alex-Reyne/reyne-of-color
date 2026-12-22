import {defineField, defineType} from 'sanity'

/**
 * One card in the Studio page's competition showcase.
 *
 * Shared by the top featured pair and the bottom showcase row, so both render
 * the same shape from one definition. The artwork is a Sanity image asset
 * (uploaded in the Studio) rather than a `/public` path, so an editor can swap a
 * piece's photo without a code change; the page falls back to the shipped
 * artwork when the field is empty.
 */
export const studioShowcaseCard = defineType({
  name: 'studioShowcaseCard',
  title: 'Showcase card',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      description: 'Upload the piece’s photo. Falls back to the shipped artwork when empty.',
    }),
    defineField({
      name: 'alt',
      title: 'Image alt text',
      type: 'string',
      description: 'Describe the artwork for screen readers.',
    }),
    defineField({
      name: 'badgeLabel',
      title: 'Badge label',
      type: 'string',
      description: 'Short line beside the number — e.g. “2026” or “Competition Award”.',
    }),
    defineField({
      name: 'label',
      title: 'Right label',
      type: 'string',
      description: 'Optional right-aligned label on featured cards — e.g. “Medal Winner”.',
    }),
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
  ],
  preview: {
    select: {title: 'title', subtitle: 'badgeLabel', media: 'image'},
  },
})
