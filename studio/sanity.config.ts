import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'reyne-of-color',

  projectId: 'x7ju92gy',
  dataset: 'production',

  plugins: [
    structureTool({
      // Homepage is a singleton: it opens the one document directly, with no
      // create/list flow, so there is never a second homepage to pick from.
      structure: S =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Homepage')
              .id('homepage')
              .child(S.document().schemaType('homepage').documentId('homepage')),
            ...S.documentTypeListItems().filter(item => item.getId() !== 'homepage'),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
