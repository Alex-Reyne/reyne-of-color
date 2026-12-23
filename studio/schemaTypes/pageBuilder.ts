import {defineArrayMember, defineType} from 'sanity'

/**
 * The flexible page body — an ordered list of bands an editor can add, remove
 * and reorder. Pre-built bands (Selected Work, Commissions) and atomic UI blocks
 * share this array, so a page can mix whole sections with free composition.
 */
export const pageBuilder = defineType({
  name: 'pageBuilder',
  type: 'array',
  of: [
    defineArrayMember({type: 'selectedWork'}),
    defineArrayMember({type: 'commissions'}),
    defineArrayMember({type: 'competitionRecord'}),
    defineArrayMember({type: 'sectionHead'}),
    defineArrayMember({type: 'ctaButton'}),
    defineArrayMember({type: 'notificationBlock'}),
    defineArrayMember({type: 'featureCards'}),
  ],
})
