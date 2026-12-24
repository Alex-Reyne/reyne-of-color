import {defineArrayMember, defineField, defineType} from 'sanity'

/** The three-card showcase row plus the full-width featured piece beneath it. */
export const selectedWork = defineType({
  name: 'selectedWork',
  title: 'Selected Work',
  type: 'object',
  fields: [
    defineField({
      name: 'enabled',
      title: 'Visible',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'headline', title: 'Headline', type: 'string'}),
    defineField({name: 'intro', title: 'Intro copy', type: 'text', rows: 2}),
    defineField({
      name: 'ctaLabel',
      title: 'Link label',
      type: 'string',
      description: 'The “Open Gallery” link beside the headline.',
    }),
    defineField({
      name: 'ctaHref',
      title: 'Link destination',
      type: 'string',
      description: 'Defaults to /gallery when empty.',
    }),
    defineField({
      name: 'cards',
      title: 'Showcase cards',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'showcaseCard',
          title: 'Showcase card',
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'meta', title: 'Meta line', type: 'string'}),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {hotspot: true},
              description:
                'Upload the card artwork. Until you do, this slot shows the shipped default image.',
            }),
            defineField({name: 'alt', title: 'Alt text', type: 'string'}),
            defineField({
              name: 'gallerySetName',
              title: 'Gallery set',
              type: 'string',
              description: 'Must match a set name in the gallery so the lightbox opens.',
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'meta', media: 'image'}},
        }),
      ],
      validation: rule => rule.max(3),
    }),
    defineField({
      name: 'featuredPiece',
      title: 'Featured piece',
      type: 'object',
      fields: [
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({name: 'meta', title: 'Eyebrow', type: 'string'}),
        defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
        defineField({
          name: 'image',
          title: 'Image',
          type: 'image',
          options: {hotspot: true},
          description:
            'Upload the featured artwork. Until you do, the band shows the shipped default image.',
        }),
        defineField({name: 'alt', title: 'Alt text', type: 'string'}),
        defineField({name: 'gallerySetName', title: 'Gallery set', type: 'string'}),
        defineField({name: 'actionLabel', title: 'Link label', type: 'string'}),
        defineField({name: 'actionHref', title: 'Link destination', type: 'string'}),
      ],
    }),
  ],
  preview: {
    select: {title: 'headline'},
  },
})
