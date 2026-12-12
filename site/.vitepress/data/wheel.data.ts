import { defineLoader } from 'vitepress'
import { SITE } from '../site'
import { loadWheel, type Wheel } from '../theme/node/wheel'

declare const data: Wheel | null
export { data }

export default defineLoader({
  load: () => loadWheel(SITE.utk),
})
