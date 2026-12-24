import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * Studio page — the single editable document behind `/studio`.
 *
 * Every field is optional: each band falls back to the shipped copy, so an
 * empty or half-filled document still renders the live page rather than a blank
 * band. Fields are grouped by band (hero, story, approach, record, cta) so the
 * form stays navigable. The headline pairs — `heroTitle` + `heroTitleAccent`, and
 * the same shape on the approach and record headings — render the leading text
 * upright and the accent tail in the italic salmon treatment.
 */
export const studioPage = defineType({
  name: 'studioPage',
  title: 'Studio Page',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'story', title: 'Story'},
    {name: 'approach', title: 'Approach'},
    {name: 'record', title: 'Competition Record'},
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
      description: 'Rendered after the title in the italic salmon accent, e.g. “Studio”.',
    }),
    defineField({name: 'heroCopy', title: 'Copy', type: 'text', rows: 2, group: 'hero'}),

    /* ─── Story ─── */
    defineField({name: 'painterEyebrow', title: 'Eyebrow', type: 'string', group: 'story'}),
    defineField({name: 'painterName', title: 'Painter name', type: 'string', group: 'story'}),
    defineField({
      name: 'painterPortrait',
      title: 'Portrait',
      type: 'image',
      group: 'story',
      options: {hotspot: true},
      description: 'Editorial portrait beside the painter name. Falls back when empty.',
    }),
    defineField({
      name: 'painterPortraitAlt',
      title: 'Portrait alt text',
      type: 'string',
      group: 'story',
      description: 'Describe the artwork for screen readers.',
    }),
    defineField({
      name: 'storyQuote',
      title: 'Pull quote',
      type: 'text',
      rows: 3,
      group: 'story',
      description: 'Rendered italic at the top of the oxblood-railed callout.',
    }),
    defineField({
      name: 'storyParagraphs',
      title: 'Bio paragraphs',
      type: 'array',
      group: 'story',
      of: [defineArrayMember({type: 'text', rows: 6})],
      description: 'One paragraph per box — rendered in order under the pull quote.',
    }),
    defineField({
      name: 'focusCards',
      title: 'Studio focus cards',
      type: 'array',
      group: 'story',
      of: [
        defineArrayMember({
          name: 'focusCard',
          title: 'Focus card',
          type: 'object',
          fields: [
            defineField({name: 'title', title: 'Headline', type: 'string'}),
            defineField({name: 'label', title: 'Label', type: 'string'}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
          ],
          preview: {select: {title: 'title', subtitle: 'label'}},
        }),
      ],
      validation: rule => rule.max(2),
    }),

    /* ─── Approach ─── */
    defineField({name: 'approachEyebrow', title: 'Eyebrow', type: 'string', group: 'approach'}),
    defineField({
      name: 'approachTitle',
      title: 'Title — leading text',
      type: 'string',
      group: 'approach',
      description: 'Rendered upright, e.g. “Built for”.',
    }),
    defineField({
      name: 'approachTitleAccent',
      title: 'Title — accent text',
      type: 'string',
      group: 'approach',
      description: 'Rendered after the title in the italic salmon accent.',
    }),
    defineField({
      name: 'approachPillars',
      title: 'Approach pillars',
      type: 'array',
      group: 'approach',
      of: [
        defineArrayMember({
          name: 'approachPillar',
          title: 'Pillar',
          type: 'object',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {
                list: [
                  {title: 'Paintbrush', value: 'paintbrush'},
                  {title: 'Flame', value: 'flame'},
                  {title: 'Shield', value: 'shield'},
                ],
                layout: 'radio',
              },
            }),
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'title', subtitle: 'icon'}},
        }),
      ],
      validation: rule => rule.max(3),
    }),

    /* ─── Competition record ─── */
    defineField({name: 'competitionEyebrow', title: 'Eyebrow', type: 'string', group: 'record'}),
    defineField({
      name: 'competitionTitle',
      title: 'Title — leading text',
      type: 'string',
      group: 'record',
      description: 'Rendered upright, e.g. “Competition”.',
    }),
    defineField({
      name: 'competitionTitleAccent',
      title: 'Title — accent word',
      type: 'string',
      group: 'record',
      description: 'Rendered after the title in the italic salmon accent, e.g. “Record”.',
    }),
    defineField({
      name: 'competitionCta',
      title: 'CTA',
      type: 'ctaLink',
      group: 'record',
      description: 'Rendered as the outlined button beside the heading.',
    }),
    defineField({
      name: 'competitionFeatured',
      title: 'Featured cards',
      type: 'array',
      group: 'record',
      of: [defineArrayMember({type: 'studioShowcaseCard'})],
      validation: rule => rule.max(2),
      description: 'The two large cards at the top of the showcase.',
    }),
    defineField({
      name: 'competitionShowcase',
      title: 'Showcase cards',
      type: 'array',
      group: 'record',
      of: [defineArrayMember({type: 'studioShowcaseCard'})],
      description: 'The smaller cards in the row beneath — numbered after the featured pair.',
    }),

    /* ─── Closing CTA ─── */
    defineField({name: 'ctaEyebrow', title: 'Eyebrow', type: 'string', group: 'cta'}),
    defineField({name: 'ctaTitle', title: 'Headline', type: 'string', group: 'cta'}),
    defineField({name: 'ctaCopy', title: 'Copy', type: 'text', rows: 2, group: 'cta'}),
    defineField({
      name: 'ctaPrimary',
      title: 'Primary action',
      type: 'ctaLink',
      group: 'cta',
      description: 'Rendered as the filled oxblood button.',
    }),
    defineField({
      name: 'ctaSecondary',
      title: 'Secondary action',
      type: 'ctaLink',
      group: 'cta',
      description: 'Rendered as the outlined button beside the primary.',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Studio Page', subtitle: 'Page settings'}
    },
  },
})
