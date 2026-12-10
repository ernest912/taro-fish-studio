import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * The settings for holiday ordering: one document, opened from the top of
 * the Studio's list (see sanity.config.ts), never a list of them.
 */
export const holidayOrdering = defineType({
  name: 'holidayOrdering',
  title: 'Holiday Order - Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'enabled',
      title: 'Take holiday orders',
      type: 'boolean',
      initialValue: true,
      description:
        'Turn off to close the holiday order page and hide its banners, e.g. when the kitchen is fully booked. The holiday dates stay closed on the regular order page either way.',
    }),
    defineField({
      name: 'dates',
      title: 'Holiday dates',
      type: 'array',
      of: [defineArrayMember({type: 'date', options: {dateFormat: 'ddd, MMM D, YYYY'}})],
      description:
        'The days the holiday menu is picked up, e.g. Dec 24 and Dec 31. These days are taken off the regular order page, so customers order them here instead. Update the year each season.',
      validation: (r) => r.required().min(1).max(4),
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
        ],
        layout: 'grid',
      },
      initialValue: ['northyork', 'woodbine'],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'noticeDays',
      title: "Days' notice",
      type: 'number',
      initialValue: 1,
      description:
        'How many days ahead a holiday order has to be placed. 1 means the last day to order for Dec 24 is Dec 23 (until midnight, Toronto time). 2 means the last day is Dec 22.',
      validation: (r) => r.required().integer().min(1).max(14),
    }),
    defineField({
      name: 'ordersClose',
      title: 'Orders close',
      type: 'date',
      options: {dateFormat: 'ddd, MMM D, YYYY'},
      description:
        "No more holiday orders, for any of the dates, from midnight at the start of this day (Toronto time). Dec 23 means the last orders can come in on Dec 22 until 11:59 pm. Leave empty to go by the days' notice alone.",
    }),
    defineField({
      name: 'firstPickup',
      title: 'First pickup hour',
      type: 'number',
      initialValue: 12,
      description: 'On the 24-hour clock: 12 is noon. Pickup times start here.',
      validation: (r) => r.required().integer().min(8).max(20),
    }),
    defineField({
      name: 'lastPickup',
      title: 'Last pickup hour',
      type: 'number',
      initialValue: 17,
      description: 'On the 24-hour clock: 17 is 5 pm.',
      validation: (r) =>
        r
          .required()
          .integer()
          .min(8)
          .max(21)
          .custom((last, ctx) => {
            const first = (ctx.document as {firstPickup?: number} | undefined)?.firstPickup
            if (typeof last !== 'number' || typeof first !== 'number') return true
            return last >= first ? true : 'The last pickup cannot be before the first.'
          }),
    }),
    defineField({
      name: 'slotMinutes',
      title: 'Pickup every',
      type: 'number',
      initialValue: 30,
      options: {
        list: [
          {title: '30 minutes', value: 30},
          {title: '60 minutes (on the hour)', value: 60},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      description:
        'How far apart the pickup times are, from the first pickup hour to the last: 30 minutes gives 12:00, 12:30 … 5:00. The order sheet follows this by itself.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Page intro',
      type: 'text',
      rows: 3,
      description:
        'The paragraph under the heading on the holiday order page. Leave empty for the standard wording.',
    }),
  ],
  preview: {
    select: {enabled: 'enabled', dates: 'dates'},
    prepare: ({enabled, dates}) => ({
      title: 'Holiday ordering',
      subtitle: [enabled ? 'Open' : 'Closed', Array.isArray(dates) ? dates.join(', ') : '']
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
