import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { SITE } from './site'
import { copyFolderFiles } from './theme/node/files'
import { socialHead } from './theme/node/head'
import { loadRedirects, writeRedirects } from './theme/node/redirects'

// Course pages link notebooks, GeoJSON and Office files. VitePress treats links with an extension it does not
// know as pages (and appends .html); this list makes them plain file links, at build time and in the browser
// (Vite exposes VITE_ variables of process.env to the client).
process.env.VITE_EXTRA_EXTENSIONS = 'ipynb,geojson,docx,pptx,xlsx,bib,tex'

export default defineConfig({
  lang: 'en-US',
  title: SITE.title,
  titleTemplate: `:title | ${SITE.tabTitle}`,
  description: SITE.description,
  srcExclude: ['data/**'],

  // Each paper with a page of its own keeps its old URL, /publications/<slug>/.
  rewrites: {
    'paper/:slug.md': 'publications/:slug/index.md',
  },

  sitemap: {
    hostname: SITE.hostname,
  },

  themeConfig: {
    siteTitle: SITE.title,
    nav: [
      { text: 'CV', link: '/fabio_miranda_cv.pdf', target: '_blank', rel: 'noopener' },
      { text: 'Publications', link: '/publications/', activeMatch: '^/publications/' },
      { text: 'Grants', link: '/grants/', activeMatch: '^/grants/' },
      { text: 'Courses', link: '/courses/', activeMatch: '^/courses/' },
      { text: 'Team', link: 'https://urbantk.org/team/' },
      { text: 'UTK', link: 'https://urbantk.org/' },
      { text: 'Impact', link: 'https://urbantk.org/impact/' },
    ],
    outline: false,
    // Site settings read by the theme's components (the theme itself holds none).
    fm: {
      papersOnHome: SITE.papersOnHome,
      grantsOnHome: SITE.grantsOnHome,
      coursesOnHome: SITE.coursesOnHome,
      institutions: SITE.institutions,
    },
  },

  transformPageData(pageData) {
    // A paper's own page takes its title from the paper, and the home page's is the tab title itself.
    if (pageData.params?.title) pageData.title = pageData.params.title
    if (pageData.relativePath === 'index.md') pageData.title = SITE.tabTitle
    pageData.frontmatter.aside ??= false
    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(...socialHead(pageData, SITE))
    if (pageData.relativePath === 'index.md') {
      pageData.frontmatter.head.push(['script', { type: 'application/ld+json' }, JSON.stringify(SITE.person)])
    }
  },

  buildEnd(siteConfig) {
    copyFolderFiles(siteConfig.srcDir, siteConfig.outDir, ['courses', 'publications'])
    writeRedirects(siteConfig.outDir, loadRedirects(), SITE.hostname)
  },

  vite: {
    resolve: {
      alias: { '@data': fileURLToPath(new URL('./data', import.meta.url)) },
    },
  },
})
