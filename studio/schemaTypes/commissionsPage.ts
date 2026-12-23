import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * Commissions page — the single editable document behind `/commissions`.
 *
 * Every field is optional: each band falls back to the shipped copy, so an
 * empty or half-filled document still renders the live page rather than a blank
 * band. The hero mirrors the homepage's, and each section below carries its own
 * sub-heading plus the list it renders — pricing tiers, the two scope lists,
 * the process steps and the request checklist.
 */
export const commissionsPage = defineType({
  name: 'commissionsPage',
  title: 'Commissions Page',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'pricing', title: 'Pricing'},
    {name: 'scope', title: 'Scope'},
    {name: 'process', title: 'Process'},
    {name: 'cta', title: 'Request CTA'},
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
      description: 'Rendered in italic salmon after the title — e.g. “Services”.',
    }),
    defineField({name: 'heroCopy', title: 'Copy', type: 'text', rows: 2, group: 'hero'}),
    defineField({
      name: 'heroPrimaryCta',
      title: 'Primary CTA',
      type: 'ctaLink',
      group: 'hero',
      description: 'Empty link scrolls to the request form at the foot of the page.',
    }),
    defineField({
      name: 'heroSecondaryCta',
      title: 'Secondary CTA',
      type: 'ctaLink',
      group: 'hero',
      description: 'Empty link jumps to the starting-prices section.',
    }),

    /* ─── Pricing ─── */
    defineField({name: 'pricingEyebrow', title: 'Eyebrow', type: 'string', group: 'pricing'}),
    defineField({name: 'pricingTitle', title: 'Title', type: 'string', group: 'pricing'}),
    defineField({name: 'pricingCopy', title: 'Copy', type: 'text', rows: 2, group: 'pricing'}),
    defineField({
      name: 'pricingTiers',
      title: 'Pricing tiers',
      type: 'array',
      group: 'pricing',
      of: [defineArrayMember({type: 'pricingTier'})],
      validation: rule => rule.max(3),
    }),
    defineField({name: 'pricingNote', title: 'Pricing note', type: 'text', rows: 4, group: 'pricing'}),

    /* ─── Scope ─── */
    defineField({name: 'scopeEyebrow', title: 'Eyebrow', type: 'string', group: 'scope'}),
    defineField({name: 'scopeTitle', title: 'Title', type: 'string', group: 'scope'}),
    defineField({name: 'scopeCopy', title: 'Copy', type: 'text', rows: 2, group: 'scope'}),
    defineField({
      name: 'scopeAccepted',
      title: 'Accepted',
      type: 'array',
      group: 'scope',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'scopeDeclined',
      title: 'Not accepted',
      type: 'array',
      group: 'scope',
      of: [defineArrayMember({type: 'string'})],
    }),

    /* ─── Process ─── */
    defineField({name: 'processEyebrow', title: 'Eyebrow', type: 'string', group: 'process'}),
    defineField({name: 'processTitle', title: 'Title', type: 'string', group: 'process'}),
    defineField({name: 'processCopy', title: 'Copy', type: 'text', rows: 2, group: 'process'}),
    defineField({
      name: 'processSteps',
      title: 'Process steps',
      type: 'array',
      group: 'process',
      of: [defineArrayMember({type: 'processStep'})],
    }),

    /* ─── Request CTA ─── */
    defineField({name: 'ctaTitle', title: 'Title', type: 'string', group: 'cta'}),
    defineField({name: 'ctaCopy', title: 'Copy', type: 'text', rows: 2, group: 'cta'}),
    defineField({
      name: 'ctaPrimary',
      title: 'Primary CTA',
      type: 'ctaLink',
      group: 'cta',
      description: 'Empty link keeps the copy-email trigger.',
    }),
    defineField({name: 'ctaSecondary', title: 'Secondary CTA', type: 'ctaLink', group: 'cta'}),
    defineField({
      name: 'ctaChecklistLabel',
      title: 'Checklist label',
      type: 'string',
      group: 'cta',
    }),
    defineField({
      name: 'ctaChecklist',
      title: 'Checklist items',
      type: 'array',
      group: 'cta',
      of: [defineArrayMember({type: 'checklistItem'})],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Commissions Page', subtitle: 'Page settings'}
    },
  },
})
