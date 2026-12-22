import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * Archive page — the single editable document behind `/archive`.
 *
 * Every field is optional: the page falls back to the shipped copy, so an empty
 * or half-filled document still renders the live page rather than a blank band.
 * Fields are grouped by band (hero, archived work, closing CTA) so the form stays
 * navigable. `pieces` holds references to the standalone `archivePiece`
 * documents: add the ones you want and drag to set the grid order (and each case
 * study's numeral). Pieces not added here stay off the page.
 */
export const archivePage = defineType({
  name: 'archivePage',
  title: 'Archive Page',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'work', title: 'Archived Work'},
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
    defineField({
      name: 'heroTitle',
      title: 'Title — leading text',
      type: 'string',
      group: 'hero',
      description: 'Rendered upright, e.g. “The”.',
    }),
    defineField({
      name: 'heroTitleAccent',
      title: 'Title — accent word',
      type: 'string',
      group: 'hero',
      description: 'Rendered after the title in the italic salmon accent, e.g. “Archive”.',
    }),
    defineField({name: 'heroCopy', title: 'Copy', type: 'text', rows: 2, group: 'hero'}),

    /* ─── Archived Work ─── */
    defineField({name: 'workEyebrow', title: 'Eyebrow', type: 'string', group: 'work'}),
    defineField({name: 'workTitle', title: 'Title', type: 'string', group: 'work'}),
    defineField({
      name: 'workHint',
      title: 'Hint',
      type: 'string',
      group: 'work',
      description: 'Small line beside the heading — e.g. “Select any piece to read its build notes”.',
    }),
    defineField({
      name: 'pieces',
      title: 'Pieces',
      type: 'array',
      group: 'work',
      of: [defineArrayMember({type: 'reference', to: [{type: 'archivePiece'}]})],
      description: 'Add pieces and drag to set the order they appear in the grid.',
    }),

    /* ─── Closing CTA ─── */
    defineField({name: 'ctaEyebrow', title: 'Eyebrow', type: 'string', group: 'cta'}),
    defineField({name: 'ctaTitle', title: 'Title', type: 'string', group: 'cta'}),
    defineField({name: 'ctaCopy', title: 'Copy', type: 'text', rows: 3, group: 'cta'}),
    defineField({
      name: 'ctaPrimary',
      title: 'Primary action',
      type: 'ctaLink',
      group: 'cta',
    }),
    defineField({
      name: 'ctaSecondary',
      title: 'Secondary action',
      type: 'ctaLink',
      group: 'cta',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Archive Page', subtitle: 'Page settings'}
    },
  },
})
