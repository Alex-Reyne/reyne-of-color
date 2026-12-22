import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'reyne-of-color',

  projectId: 'x7ju92gy',
  dataset: 'production',

  plugins: [
    structureTool({
      // Homepage, Commissions Page, Studio Page, Archive Page and Gallery are
      // singletons: they open the one document directly, with no create/list
      // flow, so there is never a second copy to pick from. Archive pieces are a
      // library of their own documents (added to the Archive Page as references),
      // and gallery categories get a drag-and-drop orderable list so the chip
      // order is set by dragging rather than a manual number.
      structure: (S, context) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Homepage')
              .id('homepage')
              .child(S.document().schemaType('homepage').documentId('homepage')),
            S.listItem()
              .title('Commissions Page')
              .id('commissionsPage')
              .child(S.document().schemaType('commissionsPage').documentId('commissionsPage')),
            S.listItem()
              .title('Studio Page')
              .id('studioPage')
              .child(S.document().schemaType('studioPage').documentId('studioPage')),
            S.listItem()
              .title('Archive Page')
              .id('archivePage')
              .child(S.document().schemaType('archivePage').documentId('archivePage')),
            S.listItem()
              .title('Archive Pieces')
              .id('archivePieces')
              .child(S.documentTypeList('archivePiece').title('Archive Pieces')),
            S.listItem()
              .title('Gallery')
              .id('gallery')
              .child(S.document().schemaType('gallery').documentId('gallery')),
            orderableDocumentListDeskItem({
              type: 'galleryCategory',
              title: 'Gallery Categories',
              S,
              context,
            }),
            ...S.documentTypeListItems().filter(item => {
              const id = item.getId()
              return (
                id === undefined ||
                !['homepage', 'commissionsPage', 'studioPage', 'archivePage', 'gallery', 'galleryCategory', 'archivePiece'].includes(id)
              )
            }),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
