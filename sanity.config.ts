import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

/**
 * Settings types: one document each, opened straight from the list rather
 * than as a list of their own. The fixed id is what the website reads.
 */
const SINGLETONS = [
  {type: 'holidayOrdering', id: 'holidayOrdering', title: 'Holiday Order - Settings'},
  {type: 'hoursCalendar', id: 'hoursCalendar', title: 'Store Hours - Holiday Calendar'},
]
const SINGLETON_TYPES = new Set(SINGLETONS.map((s) => s.type))

export default defineConfig({
  name: 'default',
  title: 'Taro\'s Fish',

  projectId: 'c0om6t0e',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items(
            S.documentTypeListItems()
              .map((item) => {
                const single = SINGLETONS.find((s) => s.type === item.getId())
                return single
                  ? S.listItem()
                      .title(single.title)
                      .id(single.id)
                      .child(S.document().schemaType(single.type).documentId(single.id))
                  : item
              }),
          ),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // No "create new" for a settings document: there is only ever the one.
    templates: (templates) => templates.filter((t) => !SINGLETON_TYPES.has(t.schemaType)),
  },

  document: {
    actions: (actions, {schemaType}) =>
      SINGLETON_TYPES.has(schemaType)
        ? actions.filter((a) => a.action !== 'duplicate' && a.action !== 'delete')
        : actions,
  },
})
