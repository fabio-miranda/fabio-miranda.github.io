// Checks the built site (site/.vitepress/dist) the way GitHub Pages will serve it. Adapted from urbantk.org's.
//
//   node scripts/check/dist.mjs               checks the build on disk
//   node scripts/check/dist.mjs --base URL    checks the old URLs against a live site instead
//
// On disk it verifies that every internal href, src, srcset and poster resolves, that every URL of the old
// hand-written site (site/data/legacy-urls.txt) still resolves to a page, a redirect stub or a file, that no
// redirect stub points at another stub, and that no stub is in the sitemap. VitePress itself only checks links
// written in Markdown, not the ones in the menu, in components or in data files.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const DIST = path.join(ROOT, 'site/.vitepress/dist')

function legacyUrls() {
  return fs
    .readFileSync(path.join(ROOT, 'site/data/legacy-urls.txt'), 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
}

// GitHub Pages: /x/ serves x/index.html, /x serves x.html or redirects to /x/ when x/ is a folder.
function resolveOnDisk(urlPath) {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0])
  const target = path.join(DIST, clean)
  if (!target.startsWith(DIST)) return null
  if (clean.endsWith('/')) return fs.existsSync(path.join(target, 'index.html')) ? path.join(target, 'index.html') : null
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return target
  if (fs.existsSync(`${target}.html`)) return `${target}.html`
  if (fs.existsSync(path.join(target, 'index.html'))) return path.join(target, 'index.html')
  return null
}

function htmlFiles(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...htmlFiles(full))
    else if (entry.name.endsWith('.html')) out.push(full)
  }
  return out
}

function pageUrl(file) {
  const rel = path.relative(DIST, file).split(path.sep).join('/')
  return `/${rel.replace(/(^|\/)index\.html$/, '$1')}`
}

function redirectTarget(html) {
  return html.match(/<meta http-equiv="refresh" content="0; url=([^"]+)"/)?.[1] ?? null
}

// Pages copied as they are (the line-arrangement demo) keep their own links, some of them long broken.
const VERBATIM = ['/projects/line-arrangement/']

function checkDisk() {
  const problems = []
  const files = htmlFiles(DIST)
  let links = 0
  for (const file of files) {
    const from = pageUrl(file)
    if (VERBATIM.some((prefix) => from.startsWith(prefix))) continue
    const html = fs.readFileSync(file, 'utf8')
    const refs = []
    for (const [, attr, value] of html.matchAll(/\s(href|src|poster|srcset)="([^"]*)"/g)) {
      if (attr === 'srcset') refs.push(...value.split(',').map((part) => part.trim().split(/\s+/)[0]))
      else refs.push(value)
    }
    for (const ref of refs) {
      if (!ref || /^(https?:|mailto:|tel:|javascript:|data:|#)/.test(ref) || ref.startsWith('//')) continue
      const absolute = new URL(ref.replace(/&amp;/g, '&'), `https://site.invalid${from}`).pathname
      links++
      if (!resolveOnDisk(absolute)) problems.push(`${from}: broken link ${ref}`)
    }
    const target = redirectTarget(html)
    if (target && !target.startsWith('http')) {
      const next = resolveOnDisk(target)
      if (!next) problems.push(`${from}: redirects to missing ${target}`)
      else if (redirectTarget(fs.readFileSync(next, 'utf8'))) problems.push(`${from}: redirect chain through ${target}`)
    }
  }
  for (const url of legacyUrls()) {
    if (!resolveOnDisk(url)) problems.push(`old URL no longer resolves: ${url}`)
  }
  const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8')
  for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const file = resolveOnDisk(new URL(loc).pathname)
    if (!file) problems.push(`sitemap lists a missing page: ${loc}`)
    else if (redirectTarget(fs.readFileSync(file, 'utf8'))) problems.push(`sitemap lists a redirect stub: ${loc}`)
  }
  console.log(`dist: ${files.length} HTML files, ${links} internal links, ${legacyUrls().length} old URLs checked`)
  return problems
}

async function checkLive(base) {
  const problems = []
  const urls = legacyUrls()
  for (const url of urls) {
    try {
      const res = await fetch(new URL(url, base), { redirect: 'follow' })
      if (!res.ok) problems.push(`${res.status} ${url}`)
    } catch (error) {
      problems.push(`${url}: ${error.message}`)
    }
  }
  console.log(`live: ${urls.length} URLs checked against ${base}`)
  return problems
}

const baseIndex = process.argv.indexOf('--base')
const problems = baseIndex > 0 ? await checkLive(process.argv[baseIndex + 1]) : checkDisk()
for (const problem of problems) console.error(`  ${problem}`)
if (problems.length) {
  console.error(`${problems.length} problem(s)`)
  process.exit(1)
}
