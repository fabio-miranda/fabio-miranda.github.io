import { createContentLoader } from 'vitepress'
import { courseSchema, describe } from '../theme/node/schema'

export interface Course {
  title: string
  code: string
  term: string
  url: string
}

declare const data: Course[]
export { data }

const SEASON: Record<string, number> = { Spring: 1, Summer: 2, Fall: 3 }

function termOrder(term: string): number {
  const [season, year] = term.split(' ')
  return Number(year) * 10 + SEASON[season]
}

// Every course is a folder under site/courses/ whose index.md names it in its frontmatter. Newest term first.
export default createContentLoader('courses/*/index.md', {
  transform(pages): Course[] {
    return pages
      .map((page) => {
        const parsed = courseSchema.safeParse(page.frontmatter)
        if (!parsed.success) throw new Error(`${page.url}index.md frontmatter is invalid:\n${describe(parsed.error)}`)
        return { title: parsed.data.title, code: parsed.data.code, term: parsed.data.term, url: page.url }
      })
      .sort((a, b) => termOrder(b.term) - termOrder(a.term) || a.code.localeCompare(b.code))
  },
})
