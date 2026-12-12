import fs from 'node:fs'
import path from 'node:path'
import yaml from 'js-yaml'
import { DATA_DIR } from './paths'
import { describe, grantsSchema } from './schema'

export interface Grant {
  name: string | null
  title: string
  funder: string
  award: string | null
  awardUrl: string | null
  years: string | null
  total: string | null
  share: string | null
  role: string
  url: string | null
}

const dollars = (amount: number | undefined) => (amount === undefined ? null : `$${amount.toLocaleString('en-US')}`)

// The grants of site/data/grants.yaml, in file order (newest first).
export function loadGrants(file = path.join(DATA_DIR, 'grants.yaml')): Grant[] {
  const parsed = grantsSchema.safeParse(yaml.load(fs.readFileSync(file, 'utf8')))
  if (!parsed.success) throw new Error(`site/data/grants.yaml is invalid:\n${describe(parsed.error)}`)
  return parsed.data.map((g) => ({
    name: g.name ?? null,
    title: g.title,
    funder: g.funder,
    award: g.award ?? null,
    awardUrl: g.award ? `https://www.nsf.gov/awardsearch/showAward?AWD_ID=${g.award}` : null,
    years: g.start === undefined ? null : g.end && g.end !== g.start ? `${g.start} to ${g.end}` : String(g.start),
    total: dollars(g.total),
    share: dollars(g.share),
    role: g.role,
    url: g.url ?? null,
  }))
}
