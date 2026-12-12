import yaml from 'js-yaml'
import { DARK_BG, ensureContrast, mix } from './color'
import { categoriesSchema, describe } from './schema'
import { CENTER_R, SIZE } from './wheel-size'

// The Urban Toolkit wheel on the home page: the UTK logo in the middle and one arc per urbantk.org category,
// each linking to urbantk.org's papers filtered to that category. The categories, their labels and colors come
// from urbantk.org's own data file at build time, and the fills are made the way urbantk.org makes its wheel's
// arcs (site/.vitepress/config.ts there), so the two wheels match.

const C = SIZE / 2
const SECTOR_IN = CENTER_R + 10
const SECTOR_OUT = C - 6
const GAP = 0.05

export interface Arc {
  id: string
  label: string
  url: string
  d: string
  // The arc's start and end angles in radians, clockwise from the right, so the home page can attach arrows.
  a0: number
  a1: number
  // Where the label goes, and its lines.
  x: number
  y: number
  lines: string[]
  fillLight: string
  fillDark: string
  hoverLight: string
  hoverDark: string
  inkLight: string
  inkDark: string
}

export interface Wheel {
  center: string
  home: string
  // The arcs' outer radius, as a share of the wheel's width.
  outer: number
  arcs: Arc[]
}

function point(r: number, angle: number): [number, number] {
  return [C + r * Math.cos(angle), C + r * Math.sin(angle)]
}

function xy(r: number, angle: number): string {
  return point(r, angle).map((v) => v.toFixed(2)).join(' ')
}

// An annular sector between two angles (clockwise on screen).
function sector(a0: number, a1: number): string {
  const large = a1 - a0 > Math.PI ? 1 : 0
  return `M${xy(SECTOR_OUT, a0)} A${SECTOR_OUT} ${SECTOR_OUT} 0 ${large} 1 ${xy(SECTOR_OUT, a1)} L${xy(SECTOR_IN, a1)} A${SECTOR_IN} ${SECTOR_IN} 0 ${large} 0 ${xy(SECTOR_IN, a0)} Z`
}

// Up to two lines, broken at the space nearest the middle.
function wrap(text: string, max: number): string[] {
  if (text.length <= max || !text.includes(' ')) return [text]
  const middle = text.length / 2
  let best = -1
  for (let i = 0; i < text.length; i++) {
    if (text[i] === ' ' && (best < 0 || Math.abs(i - middle) < Math.abs(best - middle))) best = i
  }
  return [text.slice(0, best), text.slice(best + 1)]
}

export interface WheelSource {
  categoriesUrl: string
  papersUrl: string
  center: string
  home: string
  // Category ids in the order their arcs go round; the rest follow in the file's order.
  order?: string[]
}

// Null when urbantk.org's data cannot be read: the home page then shows the logo alone.
export async function loadWheel(source: WheelSource): Promise<Wheel | null> {
  let text: string
  try {
    const response = await fetch(source.categoriesUrl, { signal: AbortSignal.timeout(15_000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    text = await response.text()
  } catch (error) {
    console.warn(`UTK wheel: could not read ${source.categoriesUrl} (${(error as Error).message}); showing the logo only`)
    return null
  }
  const parsed = categoriesSchema.safeParse(yaml.load(text))
  if (!parsed.success) {
    console.warn(`UTK wheel: urbantk.org's categories.yaml did not parse:\n${describe(parsed.error)}`)
    return null
  }
  const order = source.order ?? []
  const named = order.flatMap((id) => parsed.data.filter((c) => c.id === id))
  const categories = [...named, ...parsed.data.filter((c) => !order.includes(c.id))]
  const step = (2 * Math.PI) / Math.max(categories.length, 1)
  const arcs = categories.map((c, i) => {
    // Clockwise from the left, each category centered on its slot.
    const start = Math.PI + i * step - step / 2
    const mid = start + step / 2
    const [x, y] = point((SECTOR_IN + SECTOR_OUT) / 2, mid)
    const fillLight = mix(c.color, '#ffffff', 0.2)
    const fillDark = mix(c.color, DARK_BG, 0.26)
    const hoverLight = mix(c.color, '#ffffff', 0.34)
    const hoverDark = mix(c.color, DARK_BG, 0.4)
    return {
      id: c.id,
      label: c.label,
      url: `${source.papersUrl}${encodeURIComponent(c.id)}`,
      d: sector(start + GAP, start + step - GAP),
      a0: start + GAP,
      a1: start + step - GAP,
      x,
      y,
      lines: wrap(c.label.toUpperCase(), 11),
      fillLight,
      fillDark,
      hoverLight,
      hoverDark,
      inkLight: ensureContrast(c.color, hoverLight, 4.5),
      inkDark: ensureContrast(c.color, hoverDark, 4.5),
    }
  })
  return { center: source.center, home: source.home, outer: SECTOR_OUT / SIZE, arcs }
}
