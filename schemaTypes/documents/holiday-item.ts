import {defineField, defineType} from 'sanity'

/**
 * One item on the holiday order page (/order/holiday).
 *
 * Separate from the regular order items on purpose: the holiday menu is a
 * short list of trays and specials, priced for the season, and changing one
 * here never touches the everyday menu.
 */
export const holidayItem = defineType({
  name: 'holidayItem',
  title: 'Holiday Order - Menu Item',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'English name',
      type: 'string',
      description:
        'e.g. Sushi Special. This exact name is also the column heading in the holiday order sheet, so keep it the same once orders start coming in.',
      validation: (r) => r.required().max(60),
    }),
    defineField({
      name: 'jp',
      title: 'Japanese name',
      type: 'string',
      description: 'Shown in small grey type beside the name. Optional.',
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 2,
      description: 'The short line under the name, e.g. "12 nigiri, 6 roll pieces". Optional.',
    }),
    defineField({
      name: 'price',
      type: 'number',
      description:
        'In dollars, numbers only. Leave empty to keep the item off the page until it has a price.',
      validation: (r) => r.min(0),
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      description: 'Landscape works best. Without one the item shows a plain block.',
      options: {hotspot: true},
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort order',
      type: 'number',
      description:
        'Lower numbers appear first, on the page and in the sheet. Leave gaps (10, 20, 30…).',
    }),
  ],
  orderings: [
    {name: 'listOrder', title: 'List order', by: [{field: 'sortOrder', direction: 'asc'}]},
  ],
  preview: {
    select: {name: 'name', jp: 'jp', price: 'price', media: 'image'},
    prepare: ({name, jp, price, media}) => ({
      title: [name, jp].filter(Boolean).join(' · '),
      subtitle: typeof price === 'number' ? `$${price.toFixed(2)}` : 'No price yet: hidden',
      media,
    }),
  },
})
