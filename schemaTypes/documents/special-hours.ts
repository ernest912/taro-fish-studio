import {defineField, defineType} from 'sanity'

/** Whole hours a store can open or close at. */
const HOURS = Array.from({length: 17}, (_, i) => i + 7).map((h) => ({
  title: `${String(h).padStart(2, '0')}:00`,
  value: h,
}))

/**
 * A day, or run of days, a store is open on different hours from its usual
 * week, including a day it is usually closed.
 *
 * The online order page offers pickup on these hours, and the holiday hours
 * calendar shows them. A closed day entered under "Store Hours - Closed Days"
 * wins over this. Old entries can be left in place: one that has ended no
 * longer affects anything.
 *
 * Its own type rather than an option on closures so a site that only knows
 * about closures never reads an opening as a closed day.
 */
export const specialHours = defineType({
  name: 'specialHours',
  title: 'Store Hours - Special Hours',
  type: 'document',
  fields: [
    defineField({
      name: 'note',
      type: 'string',
      description: 'For you, e.g. "Christmas Eve" or "Extra holiday opening". Not shown on the site.',
      validation: (r) => r.max(40),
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
      description: 'Tick every store open on these hours.',
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'start',
      title: 'First day',
      type: 'date',
      options: {dateFormat: 'ddd, MMM D, YYYY'},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'end',
      title: 'Last day',
      type: 'date',
      options: {dateFormat: 'ddd, MMM D, YYYY'},
      description: 'Leave empty if it is a single day.',
      validation: (r) =>
        r.custom((end, ctx) => {
          const start = (ctx.document as {start?: string} | undefined)?.start
          if (!end || !start) return true
          return end >= start ? true : 'The last day cannot be before the first.'
        }),
    }),
    defineField({
      name: 'opens',
      title: 'Opens at',
      type: 'number',
      options: {list: HOURS},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'closes',
      title: 'Closes at',
      type: 'number',
      options: {list: HOURS},
      validation: (r) =>
        r.required().custom((closes, ctx) => {
          const opens = (ctx.document as {opens?: number} | undefined)?.opens
          return typeof closes === 'number' && typeof opens === 'number' && closes <= opens
            ? 'Closing has to be after opening.'
            : true
        }),
    }),
  ],
  orderings: [{name: 'byDate', title: 'Date', by: [{field: 'start', direction: 'desc'}]}],
  preview: {
    select: {note: 'note', start: 'start', end: 'end', stores: 'stores', opens: 'opens', closes: 'closes'},
    prepare: ({note, start, end, stores, opens, closes}) => ({
      title: `Open ${opens ?? '?'}:00–${closes ?? '?'}:00${note ? ` · ${note}` : ''}`,
      subtitle: [
        end && end !== start ? `${start} → ${end}` : start,
        Array.isArray(stores) && stores.length === 3 ? 'All stores' : (stores ?? []).join(', '),
      ]
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
