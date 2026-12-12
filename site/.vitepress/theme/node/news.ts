import fs from 'node:fs'
import path from 'node:path'
import yaml from 'js-yaml'
import MarkdownIt from 'markdown-it'
import { DATA_DIR } from './paths'
import { describe, newsSchema } from './schema'

export interface Update {
  date: string
  // "August 2026"
  label: string
  // The text as inline HTML (Markdown allowed: emphasis, links).
  html: string
  link: string | null
}

const md = new MarkdownIt({ html: false, linkify: false, typographer: false })

function monthLabel(date: string): string {
  const [year, month] = date.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
}

// The updates of site/data/news.yaml, newest first. Items of the same month keep the file's order.
export function loadNews(file = path.join(DATA_DIR, 'news.yaml')): Update[] {
  const parsed = newsSchema.safeParse(yaml.load(fs.readFileSync(file, 'utf8')))
  if (!parsed.success) throw new Error(`site/data/news.yaml is invalid:\n${describe(parsed.error)}`)
  return parsed.data
    .map((item) => ({
      date: item.date,
      label: monthLabel(item.date),
      html: md.renderInline(item.text),
      link: item.link ?? null,
    }))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}
