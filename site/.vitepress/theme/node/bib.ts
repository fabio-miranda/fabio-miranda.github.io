import fs from 'node:fs'
import path from 'node:path'
import { parse, type Entry } from '@retorquere/bibtex-parser'
import { DATA_DIR } from './paths'

// Fields that only this site reads. They are removed from the BibTeX that visitors copy.
export const SITE_FIELDS = [
  'presented', 'pdf', 'code', 'video', 'award', 'page', 'slug', 'teaser', 'abstract', 'extras', 'listed',
]

export interface Paper {
  key: string
  type: string
  title: string
  authors: string[]
  venue: string
  presented: string | null
  year: number
  doi: string | null
  arxiv: string | null
  url: string | null
  pdf: string | null
  code: string | null
  video: string | null
  page: string | null
  award: string | null
  // The paper's own page on this site, /publications/<slug>/, built from the fields below.
  slug: string | null
  teaser: string | null
  abstract: string | null
  extras: { label: string; url: string }[]
  // False for papers that only have their own page (theses, short versions) and stay off the lists.
  listed: boolean
  bibtex: string
}

function clean(text: string | undefined): string {
  // The parser writes {\'\i} as a dotless i plus a combining accent.
  return (text ?? '').replace(/ı́/g, 'í').normalize('NFC').replace(/\s+/g, ' ').trim()
}

// Splits the body of a raw entry into its top-level `name = value` fields and drops the named ones.
export function stripFields(raw: string, names: string[]): string {
  const drop = new Set(names.map((n) => n.toLowerCase()))
  const keyEnd = raw.indexOf(',')
  const head = raw.slice(0, keyEnd + 1).trim()
  const body = raw.slice(keyEnd + 1, raw.lastIndexOf('}'))
  const fields: string[] = []
  let depth = 0
  let quoted = false
  let start = 0
  for (let i = 0; i < body.length; i++) {
    const ch = body[i]
    if (ch === '{') depth++
    else if (ch === '}') depth--
    else if (ch === '"' && depth === 0) quoted = !quoted
    else if (ch === ',' && depth === 0 && !quoted) {
      fields.push(body.slice(start, i))
      start = i + 1
    }
  }
  fields.push(body.slice(start))
  const kept = fields
    .map((f) => f.replace(/^\s*%.*$/gm, '').trim())
    .filter((f) => f && !drop.has(f.split('=')[0].trim().toLowerCase()))
    .map((f) => `  ${f.replace(/\s*=\s*/, ' = ')}`)
  return `${head}\n${kept.join(',\n')}\n}`
}

// `Label|https://a; Label two|https://b`
function extras(value: string | undefined, key: string): { label: string; url: string }[] {
  return (value ?? '')
    .split(';')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const bar = part.indexOf('|')
      if (bar < 0) throw new Error(`papers.bib: ${key} has an extras item without "|": ${part}`)
      return { label: clean(part.slice(0, bar)), url: part.slice(bar + 1).trim() }
    })
}

// Paragraphs of an abstract, kept apart by a blank line in the field (read verbatim, so the escapes BibTeX needs
// for & % $ # _ are undone here).
function abstract(value: string | undefined): string | null {
  if (!value) return null
  return value
    .replace(/\\([&%$#_])/g, '$1')
    .split(/\n\s*\n/)
    .map((p) => clean(p))
    .filter(Boolean)
    .join('\n\n')
}

function toPaper(entry: Entry): Paper {
  const f = entry.fields as Record<string, any>
  const year = Number.parseInt(f.year ?? f.date ?? '', 10)
  if (!Number.isFinite(year)) throw new Error(`papers.bib: ${entry.key} has no year`)
  if (!f.title) throw new Error(`papers.bib: ${entry.key} has no title`)
  const arxiv =
    (f.archiveprefix ?? '').toLowerCase() === 'arxiv' || (f.eprinttype ?? '').toLowerCase() === 'arxiv'
      ? clean(f.eprint)
      : null
  const slug = f.slug ? clean(f.slug) : null
  if (slug && !/^[a-z0-9-]+$/.test(slug)) throw new Error(`papers.bib: ${entry.key} has a bad slug: ${slug}`)
  const listed = (f.listed ?? 'true').toString().trim().toLowerCase() !== 'false'
  if (!listed && !slug) throw new Error(`papers.bib: ${entry.key} is unlisted and has no page of its own (slug)`)
  return {
    key: entry.key,
    type: entry.type,
    title: clean(f.title),
    authors: (f.author ?? []).map((a: any) =>
      clean(a.name ?? [a.firstName, a.prefix, a.lastName, a.suffix].filter(Boolean).join(' ')),
    ),
    venue: clean(
      f.journal ?? f.journaltitle ?? f.booktitle ?? f.school ?? f.howpublished ?? (arxiv ? 'arXiv preprint' : f.publisher?.[0]),
    ),
    presented: f.presented ? clean(f.presented) : null,
    year,
    doi: f.doi ? clean(f.doi) : null,
    arxiv,
    url: f.url ? clean(f.url) : null,
    pdf: f.pdf ?? null,
    code: f.code ?? null,
    video: f.video ?? null,
    page: f.page ?? null,
    award: f.award ? clean(f.award) : null,
    slug,
    teaser: f.teaser ?? null,
    abstract: abstract(f.abstract),
    extras: extras(f.extras, entry.key),
    listed,
    bibtex: stripFields(entry.input, SITE_FIELDS),
  }
}

export function loadPapers(file = path.join(DATA_DIR, 'papers.bib')): Paper[] {
  const library = parse(fs.readFileSync(file, 'utf8'), {
    sentenceCase: false,
    caseProtection: false,
    verbatimFields: ['url', 'doi', 'eprint', 'pdf', 'code', 'video', 'teaser', 'page', 'slug', 'extras', 'abstract', /^file$/],
  })
  if (library.errors.length) {
    throw new Error(`papers.bib: ${library.errors.map((e) => JSON.stringify(e)).join('; ')}`)
  }
  const seen = new Set<string>()
  const slugs = new Set<string>()
  for (const entry of library.entries) {
    if (seen.has(entry.key)) throw new Error(`papers.bib: duplicate key ${entry.key}`)
    seen.add(entry.key)
  }
  const papers = library.entries.map(toPaper)
  for (const paper of papers) {
    if (!paper.slug) continue
    if (slugs.has(paper.slug)) throw new Error(`papers.bib: duplicate slug ${paper.slug}`)
    slugs.add(paper.slug)
  }
  // Newest year first; within a year, the order of the file (the sort is stable).
  return papers.sort((a, b) => b.year - a.year)
}
