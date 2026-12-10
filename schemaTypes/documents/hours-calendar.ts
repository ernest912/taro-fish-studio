import {defineField, defineType} from 'sanity'

/**
 * The holiday hours calendar: one document, opened from the Studio's list
 * (see sanity.config.ts). It only sets which days the calendar covers; the
 * hours in it come from each store's usual week and the entries under
 * "Store Hours - Closed Days" and "Store Hours - Special Hours".
 */
export const hoursCalendar = defineType({
  name: 'hoursCalendar',
  title: 'Store Hours - Holiday Calendar',
  type: 'document',
  fields: [
    defineField({
      name: 'firstDay',
      title: 'First day',
      type: 'date',
      options: {dateFormat: 'ddd, MMM D, YYYY'},
      description:
        'The calendar of opening hours on each store page and on the order pages starts here. Leave both days empty for no calendar.',
    }),
    defineField({
      name: 'lastDay',
      title: 'Last day',
      type: 'date',
      options: {dateFormat: 'ddd, MMM D, YYYY'},
      description: 'The calendar ends here, and disappears from the site by itself after this day.',
      validation: (r) =>
        r.custom((last, ctx) => {
          const first = (ctx.document as {firstDay?: string} | undefined)?.firstDay
          if (!first && !last) return true
          if (!first || !last) return 'Set both days, or neither.'
          if (last < first) return 'The last day cannot be before the first.'
          return true
        }),
    }),
  ],
  preview: {prepare: () => ({title: 'Holiday Calendar'})},
})
