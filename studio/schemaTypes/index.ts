import {ctaButton} from './blocks/ctaButton'
import {competitionRecord} from './blocks/competitionRecord'
import {featureCards} from './blocks/featureCards'
import {notificationBlock} from './blocks/notificationBlock'
import {sectionHead} from './blocks/sectionHead'
import {archiveFallbackImage} from './archiveFallbackImage'
import {archiveImage} from './archiveImage'
import {archivePage} from './archivePage'
import {archivePiece} from './archivePiece'
import {awardItem} from './awardItem'
import {checklistItem} from './checklistItem'
import {commissions} from './commissions'
import {commissionsPage} from './commissionsPage'
import {ctaLink} from './ctaLink'
import {gallery} from './gallery'
import {galleryCategory} from './galleryCategory'
import {galleryPiece} from './galleryPiece'
import {homepage} from './homepage'
import {pageBuilder} from './pageBuilder'
import {pricingTier} from './pricingTier'
import {processStep} from './processStep'
import {selectedWork} from './selectedWork'
import {serviceTier} from './serviceTier'
import {studioShowcaseCard} from './showcaseCard'
import {studioPage} from './studioPage'

/**
 * Document and object types registered with the Studio. Bands and page-builder
 * blocks live in their own files so a new page can compose them without touching
 * this list.
 */
export const schemaTypes = [
  archivePage,
  homepage,
  commissionsPage,
  studioPage,
  gallery,
  galleryCategory,
  galleryPiece,
  pageBuilder,
  archivePiece,
  archiveImage,
  archiveFallbackImage,
  selectedWork,
  commissions,
  competitionRecord,
  sectionHead,
  ctaButton,
  notificationBlock,
  featureCards,
  serviceTier,
  awardItem,
  studioShowcaseCard,
  ctaLink,
  pricingTier,
  processStep,
  checklistItem,
]
