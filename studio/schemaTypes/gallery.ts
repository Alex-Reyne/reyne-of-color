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
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'page', title: 'Page'},
    {name: 'cta', title: 'Closing CTA'},
  ],
  fields: [
    /* ─── Hero ─── */
    defineField({
      name: 'heroBackground',
      title: 'Hero background',
      type: 'image',
      group: 'hero',
      options: {hotspot: true},
      description: 'Full-bleed opening artwork. Falls back to the shipped image when empty.',
    }),
    defineField({name: 'heroEyebrow', title: 'Eyebrow', type: 'string', group: 'hero'}),
    defineField({name: 'heroTitle', title: 'Title', type: 'string', group: 'hero'}),
    defineField({
      name: 'heroTitleAccent',
      title: 'Title — accent tail',
      type: 'string',
      group: 'hero',
      description: 'Rendered in italic salmon after the title — e.g. “Models”.',
    }),
    defineField({name: 'heroCopy', title: 'Copy', type: 'text', rows: 2, group: 'hero'}),

    /* ─── Page ─── */
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'page',
      initialValue: 'Gallery',
    }),
    defineField({
      name: 'searchPlaceholder',
      title: 'Search placeholder',
      type: 'string',
      group: 'page',
      initialValue: 'Search models…',
    }),
    defineField({
      name: 'collectionCount',
      title: 'Collection total',
      type: 'number',
      group: 'page',
      description: 'Total pieces in the collection — shown in the count readout tail.',
    }),

    /* ─── Closing CTA ─── */
    defineField({name: 'ctaEyebrow', title: 'Eyebrow', type: 'string', group: 'cta'}),
    defineField({name: 'ctaTitle', title: 'Title', type: 'string', group: 'cta'}),
    defineField({name: 'ctaCopy', title: 'Copy', type: 'text', rows: 2, group: 'cta'}),
    defineField({name: 'ctaPrimary', title: 'Primary CTA', type: 'ctaLink', group: 'cta'}),
    defineField({name: 'ctaSecondary', title: 'Secondary CTA', type: 'ctaLink', group: 'cta'}),
  ],
  preview: {
    prepare() {
      return {title: 'Gallery', subtitle: 'Page settings'}
    },
  },
})
