import {defineField, defineType} from 'sanity'

/**
 * Homepage — the single editable document behind `/`.
 *
 * Every field is optional: each band owns a designed default, so an empty or
 * half-filled document still renders the shipped page rather than a blank band.
 * `sections` is an ordered array of registered bands and blocks, so an editor
 * can add, reorder, switch off (`enabled`) or remove one without touching code.
 */
export const homepage = defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  fields: [
    defineField({
      name: 'heroBackground',
      title: 'Hero background',
      type: 'image',
      options: {hotspot: true},
      description: 'Full-bleed opening artwork. Falls back to the shipped image when empty.',
    }),
    defineField({
      name: 'heroEyebrow',
      title: 'Hero eyebrow',
      type: 'string',
      description: 'Uppercase kicker above the title — e.g. “Miniature & Display Painting”.',
    }),
    defineField({
      name: 'heroTitle',
      title: 'Hero title — first line',
      type: 'string',
    }),
    defineField({
      name: 'heroTitleLine2',
      title: 'Hero title — accent tail',
      type: 'string',
      description: 'Rendered inline after the title in the salmon accent — e.g. “of Color”.',
    }),
    defineField({
      name: 'heroCopy',
      title: 'Hero copy',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'heroPrimaryCta',
      title: 'Hero primary CTA',
      type: 'object',
      fields: [
        defineField({name: 'label', title: 'Label', type: 'string'}),
        defineField({name: 'href', title: 'Link', type: 'string'}),
      ],
    }),
    defineField({
      name: 'heroSecondaryCta',
      title: 'Hero secondary CTA',
      type: 'object',
      fields: [
        defineField({name: 'label', title: 'Label', type: 'string'}),
        defineField({name: 'href', title: 'Link', type: 'string'}),
      ],
    }),
    defineField({
      name: 'sections',
      title: 'Page sections',
      type: 'pageBuilder',
      description: 'Rendered top to bottom. Add, drag to reorder, or switch a band off to hide it.',
    }),
  ],
})
