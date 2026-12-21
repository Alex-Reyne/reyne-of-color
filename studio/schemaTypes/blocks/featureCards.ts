import {defineArrayMember, defineField, defineType} from 'sanity'

/** A row of icon-led feature cards — the same card shape the service tiers use. */
export const featureCards = defineType({
  name: 'featureCards',
  title: 'Feature cards',
  type: 'object',
  fields: [
    defineField({name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true}),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      of: [defineArrayMember({type: 'serviceTier'})],
      validation: rule => rule.max(3),
    }),
  ],
})
