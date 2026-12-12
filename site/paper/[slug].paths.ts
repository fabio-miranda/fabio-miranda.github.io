import { loadPapers } from '../.vitepress/theme/node/bib'

// One page per paper that has a slug in papers.bib; the config's rewrite serves it at /publications/<slug>/.
export default {
  watch: ['../data/papers.bib'],
  paths() {
    return loadPapers()
      .filter((paper) => paper.slug)
      .map((paper) => ({ params: { slug: paper.slug!, title: paper.title } }))
  },
}
