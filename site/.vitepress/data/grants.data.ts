import { defineLoader } from 'vitepress'
import { loadGrants, type Grant } from '../theme/node/grants'

declare const data: Grant[]
export { data }

export default defineLoader({
  watch: ['../../data/grants.yaml'],
  load: () => loadGrants(),
})
