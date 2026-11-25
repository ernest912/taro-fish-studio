import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * A posting on the "Work with us" page, laid out like the shop's own job
 * descriptions: a description in the shop's words, then Responsibilities and
 * Requirements. The "Our Mission" paragraph every description opens with is
 * shown once at the top of the page rather than repeated in each posting.
 */
export const job = defineType({
  name: 'job',
  title: 'Jobs - Job Opening',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Job title',
      type: 'string',
      description: 'e.g. Front of House, Back of House.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      description: 'Used in the application link. Click Generate.',
      options: {source: 'title', maxLength: 60},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'locations',
      title: 'Locations',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      description:
        'Every store hiring for this role. With more than one ticked, applicants choose which store they are applying to.',
      options: {
        list: ['North York', 'Woodbine', 'Markham'],
        layout: 'grid',
      },
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'types',
      title: 'Employment type',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      description: 'Tick every type this role is open to, e.g. both Full-time and Part-time.',
      options: {
        list: ['Full-time', 'Part-time', 'Contract', 'Seasonal'],
        layout: 'grid',
      },
    }),
    defineField({
      name: 'description',
      type: 'array',
      description:
        'The "Description" part of the job description. Paste it in as written: paragraphs stay paragraphs. For roles within the posting (e.g. Sushi Chef, Kitchen Preparation) use the "Role" style for the name, then a normal paragraph under it.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Role', value: 'h4'},
          ],
          lists: [{title: 'Bullet', value: 'bullet'}],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [],
          },
        }),
      ],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'responsibilities',
      title: 'Responsibilities',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      description: 'One bullet per line.',
      validation: (r) => r.min(1),
    }),
    defineField({
      name: 'requirements',
      title: 'Requirements',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      description: 'One bullet per line.',
      validation: (r) => r.min(1),
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort order',
      type: 'number',
      description: 'Lower numbers appear first. Leave gaps (10, 20, 30…).',
    }),
  ],
  orderings: [
    {name: 'listOrder', title: 'List order', by: [{field: 'sortOrder', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', locations: 'locations', types: 'types'},
    prepare: ({title, locations, types}) => ({
      title,
      subtitle: [(locations ?? []).join(', '), (types ?? []).join(' / ')]
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
