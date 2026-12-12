import { defineLoader } from 'vitepress'
import { loadNews, type Update } from '../theme/node/news'

declare const data: Update[]
export { data }

export default defineLoader({
  watch: ['../../data/news.yaml'],
  load: () => loadNews(),
})
