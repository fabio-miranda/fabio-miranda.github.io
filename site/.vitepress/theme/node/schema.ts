import { z } from 'zod'

const year = z.number().int().min(1900).max(2100)

// site/data/grants.yaml: urbantk.org's grants schema plus the role. Unknown keys fail the build.
export const grantsSchema = z.array(
  z
    .object({
      name: z.string().optional(),
      title: z.string(),
      funder: z.string(),
      award: z.string().regex(/^\d+$/, 'expected an NSF award number').optional(),
      start: year.optional(),
      end: year.optional(),
      total: z.number().int().positive().optional(),
      share: z.number().int().positive().optional(),
      role: z.string(),
      url: z.string().url().optional(),
    })
    .strict()
    .refine((g) => !g.end || (g.start !== undefined && g.start <= g.end), 'end needs a start no later than it')
    .refine((g) => !g.total || !g.share || g.share <= g.total, 'share is more than total'),
)

// site/data/news.yaml: one short update per item, newest first.
export const newsSchema = z.array(
  z
    .object({
      date: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'expected YYYY-MM'),
      text: z.string(),
      link: z.string().regex(/^(https?:\/\/|\/)/, 'expected a full URL or a path starting with /').optional(),
    })
    .strict(),
)

// Frontmatter of site/courses/<course>/index.md.
export const courseSchema = z
  .object({
    title: z.string(),
    code: z.string().regex(/^CS \d{3}$/, 'expected a course code such as "CS 424"'),
    term: z.string().regex(/^(Spring|Summer|Fall) \d{4}$/, 'expected a term such as "Fall 2026"'),
  })
  .passthrough()

// site/data/redirects.yaml: old paths that forward elsewhere.
export const redirectsSchema = z.array(
  z
    .object({
      from: z.string().regex(/^\/.*\/$/, 'expected a path like /old/'),
      to: z.string(),
    })
    .strict(),
)

// urbantk.org's site/data/categories.yaml, read for the wheel. Extra keys there are ignored.
export const categoriesSchema = z.array(
  z.object({
    id: z.string(),
    label: z.string(),
    color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'expected a #rrggbb color'),
  }),
)

export function describe(error: z.ZodError): string {
  return z.prettifyError(error)
}
