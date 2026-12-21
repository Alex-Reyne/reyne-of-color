import {ctaButton} from './blocks/ctaButton'
import {featureCards} from './blocks/featureCards'
import {notificationBlock} from './blocks/notificationBlock'
import {sectionHead} from './blocks/sectionHead'
import {commissions} from './commissions'
import {gallery} from './gallery'
import {galleryCategory} from './galleryCategory'
import {galleryPiece} from './galleryPiece'
import {homepage} from './homepage'
import {pageBuilder} from './pageBuilder'
import {selectedWork} from './selectedWork'
import {serviceTier} from './serviceTier'

/**
 * Document and object types registered with the Studio. Bands and page-builder
 * blocks live in their own files so a new page can compose them without touching
 * this list.
 */
export const schemaTypes = [
  homepage,
  gallery,
  galleryCategory,
  galleryPiece,
  pageBuilder,
  selectedWork,
  commissions,
  sectionHead,
  ctaButton,
  notificationBlock,
  featureCards,
  serviceTier,
]
