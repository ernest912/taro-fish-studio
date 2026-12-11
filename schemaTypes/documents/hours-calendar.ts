import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * The holiday hours calendar: one document, opened from the Studio's list
 * (see sanity.config.ts). It sets which days the calendar covers and any
 * notes under it; the hours in it come from each store's usual week and the
 * entries under "Store Hours - Closed Days" and "Store Hours - Special Hours".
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
        'The calendar of opening hours on the store pages, the menu page and the order pages starts here. Leave both days empty for no calendar.',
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
    defineField({
      name: 'notes',
      title: 'Notes under the calendar',
      type: 'array',
      description:
        'Anything the hours alone do not say, e.g. "Dine-in is closed from Dec 21 – Jan 6." Update or remove these each season. The Dec 24 / Dec 31 pre-order note and the "back to our regular hours" line are added by themselves.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'calendarNote',
          title: 'Note',
          fields: [
            defineField({
              name: 'text',
              type: 'string',
              validation: (r) => r.required().max(140),
            }),
            defineField({
              name: 'stores',
              title: 'Which stores',
              type: 'array',
              of: [{type: 'string'}],
              options: {
                list: [
                  {title: 'North York', value: 'northyork'},
                  {title: 'Woodbine', value: 'woodbine'},
                  {title: 'Markham', value: 'markham'},
                ],
                layout: 'grid',
              },
              description: "The note shows only on these stores' calendars.",
              validation: (r) => r.required().min(1),
            }),
          ],
          preview: {
            select: {title: 'text', stores: 'stores'},
            prepare: ({title, stores}) => ({title, subtitle: (stores ?? []).join(', ')}),
          },
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Holiday Calendar'})},
})
