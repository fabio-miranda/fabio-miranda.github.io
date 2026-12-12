import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { h } from 'vue'
import './styles/vars.css'
import './styles/base.css'
import CourseList from './components/CourseList.vue'
import GrantList from './components/GrantList.vue'
import HeroBio from './components/HeroBio.vue'
import HeroPhoto from './components/HeroPhoto.vue'
import HomeSection from './components/HomeSection.vue'
import HomeUtk from './components/HomeUtk.vue'
import PaperList from './components/PaperList.vue'
import PaperPage from './components/PaperPage.vue'
import SiteFooter from './components/SiteFooter.vue'
import UpdateList from './components/UpdateList.vue'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'home-hero-image': () => h(HeroPhoto),
      'home-hero-info-after': () => h(HeroBio),
      'layout-bottom': () => h(SiteFooter),
    })
  },
  enhanceApp({ app }) {
    // Components used from Markdown pages.
    app.component('HomeSection', HomeSection)
    app.component('HomeUtk', HomeUtk)
    app.component('UpdateList', UpdateList)
    app.component('PaperList', PaperList)
    app.component('PaperPage', PaperPage)
    app.component('GrantList', GrantList)
    app.component('CourseList', CourseList)
  },
} satisfies Theme
