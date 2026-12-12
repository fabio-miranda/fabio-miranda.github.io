<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as wheelData } from '@data/wheel.data'
import HomeSection from './HomeSection.vue'
import UtkWheel from './UtkWheel.vue'

// The Urban Toolkit section, kept short (owner): UTK on the left (its note is the slot, written in index.md), the
// UTK wheel beside it, and one row per category the home page shows: the tool's logo, its linked name (the row's
// only links, owner) and a few lines about it. On a wide screen a straight, level arrow joins each row's logo to its
// category's arc, drawn once the page is laid out (frontmatter `utk` and `cards`).
interface Card {
  // A category id from urbantk.org's categories.yaml: the arc the row's arrow starts from.
  category: string
  name: string
  link: string
  // A second tool shown after the first, with its own link.
  also?: { name: string; link: string }
  // The tool's logo, or, for a tool without one, a few letters shown on its category's color.
  logo?: string
  monogram?: string
  text: string
}
interface Arrow {
  id: string
  d: string
  head: string
  light: string
  dark: string
}

// The width from which the rows sit beside the wheel and the arrows are drawn; the styles' media rule matches it.
const WIDE = '(min-width: 1100px)'

const { frontmatter } = useData()
const utk = frontmatter.value.utk as { name: string }
const cards = (frontmatter.value.cards ?? []) as Card[]

const grid = ref<HTMLElement | null>(null)
const wheel = ref<{ $el: HTMLElement } | null>(null)
// Each row's logo: where its arrow points.
const targets: (HTMLElement | null)[] = []
const arrows = ref<Arrow[]>([])

const TAU = 2 * Math.PI
const fixed = (v: number) => v.toFixed(1)

// A monogram's color: its category's, as the arc's label shows it.
function monogramStyle(card: Card) {
  const arc = wheelData?.arcs.find((a) => a.id === card.category)
  return arc ? { '--fm-mono': arc.inkLight } : {}
}

// The heights, from the wheel's center, at which an arc of radius r faces right, so that a level line drawn from
// it to the right crosses nothing else of the wheel; null for an arc on the wheel's left half.
function facingRight(a0: number, a1: number, r: number): [number, number] | null {
  let from = a0
  while (from >= Math.PI) from -= TAU
  while (from < -Math.PI) from += TAU
  const to = Math.min(from + (a1 - a0), Math.PI / 2)
  from = Math.max(from, -Math.PI / 2)
  return from < to ? [r * Math.sin(from), r * Math.sin(to)] : null
}

function draw() {
  const box = grid.value?.getBoundingClientRect()
  const w = wheel.value?.$el?.getBoundingClientRect()
  if (!wheelData || !box || !w || !window.matchMedia(WIDE).matches) {
    arrows.value = []
    return
  }
  const cx = w.left + w.width / 2 - box.left
  const cy = w.top + w.height / 2 - box.top
  // A little off the arcs, clear of the labels that reach their edge.
  const r = wheelData.outer * w.width + 6
  arrows.value = cards.flatMap((card, i) => {
    const arc = wheelData!.arcs.find((a) => a.id === card.category)
    const target = targets[i]
    const range = arc && facingRight(arc.a0, arc.a1, r)
    if (!arc || !target || !range) return []
    const t = target.getBoundingClientRect()
    const tx = t.left - box.left - 6
    // Level with the logo's middle, kept 6px in from the ends of the arc's right-facing part; the styles space
    // the rows so that it needs no moving.
    const lo = range[0] + 6
    const dy = Math.min(Math.max(t.top + t.height / 2 - box.top - cy, lo), Math.max(lo, range[1] - 6))
    const y = cy + dy
    const sx = cx + Math.sqrt(r * r - dy * dy)
    const d = `M${fixed(sx)} ${fixed(y)} H${fixed(tx - 8)}`
    const head = `M${fixed(tx)} ${fixed(y)} L${fixed(tx - 9)} ${fixed(y - 5)} L${fixed(tx - 9)} ${fixed(y + 5)} Z`
    return [{ id: card.category, d, head, light: arc.inkLight, dark: arc.inkDark }]
  })
}

let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(() => draw())
  if (grid.value) observer.observe(grid.value)
  document.fonts?.ready.then(draw)
  draw()
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <HomeSection id="urban-toolkit" title="The Urban Toolkit">
    <div ref="grid" class="fm-utk">
      <svg v-if="arrows.length" class="fm-utk-arrows" aria-hidden="true">
        <g v-for="arrow in arrows" :key="arrow.id" :style="{ '--a-l': arrow.light, '--a-d': arrow.dark }">
          <path class="fm-utk-arrow" :d="arrow.d" />
          <path class="fm-utk-head" :d="arrow.head" />
        </g>
      </svg>
      <article class="fm-utk-main">
        <div class="fm-utk-about">
          <h3 class="fm-utk-name">{{ utk.name }}</h3>
          <div class="fm-utk-text"><slot /></div>
        </div>
        <UtkWheel ref="wheel" class="fm-utk-wheel" />
      </article>
      <div class="fm-utk-cards">
        <article v-for="(card, i) in cards" :key="card.category" class="fm-utk-card">
          <span :ref="(el) => (targets[i] = el as HTMLElement | null)" class="fm-utk-logo">
            <img v-if="card.logo" :src="withBase(card.logo)" alt="" />
            <span v-else class="fm-utk-mono" :style="monogramStyle(card)" aria-hidden="true">{{ card.monogram }}</span>
          </span>
          <div>
            <h3 class="fm-utk-name">
              <a :href="card.link" target="_blank" rel="noopener">{{ card.name }}</a
              ><template v-if="card.also">
                + <a :href="card.also.link" target="_blank" rel="noopener">{{ card.also.name }}</a></template
              >
            </h3>
            <p class="fm-utk-text">{{ card.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </HomeSection>
</template>

<style scoped>
/* The wheel's size. */
.fm-utk {
  --fm-utk-h: 222px;
  position: relative;
  display: grid;
  gap: 16px;
}

.fm-utk-arrows {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.fm-utk-arrow {
  fill: none;
  stroke: var(--a-l);
  stroke-width: 1.75;
  stroke-linecap: round;
}

.fm-utk-head {
  fill: var(--a-l);
}

.dark .fm-utk-arrow {
  stroke: var(--a-d);
}

.dark .fm-utk-head {
  fill: var(--a-d);
}

/* UTK's note and the wheel side by side; on a phone, the wheel goes under the note. */
.fm-utk-main {
  display: grid;
  gap: 12px;
  justify-items: center;
}

@media (min-width: 640px) {
  .fm-utk-main {
    grid-template-columns: minmax(0, 280px) var(--fm-utk-h);
    gap: 16px;
    align-items: center;
    justify-content: start;
  }
}

.fm-utk-main .fm-utk-wheel {
  width: var(--fm-utk-h);
}

/* From WIDE up, the rows sit to the right, with room between them and the wheel for the arrows, and the middle
   row level with the wheel's center. */
@media (min-width: 1100px) {
  .fm-utk {
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 56px;
    align-items: center;
  }
}

.fm-utk-name {
  margin: 0;
  border: 0;
  padding: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.3;
}

.fm-utk-text {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.fm-utk-text :deep(p) {
  margin: 0;
  font-size: inherit;
  line-height: inherit;
}

/* A row's linked name. The page's link rule outranks a plain class, so the color and underline are set here. */
.fm-utk-name a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.fm-utk-name a:hover {
  text-decoration: underline;
}

/* Capped in width so that, when the rows go under the wheel on a narrower screen, the text stays near its logo,
   which there sits level with the name. */
.fm-utk-cards {
  display: grid;
  gap: 6px;
  max-width: 600px;
}

.fm-utk-card {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  gap: 14px;
  align-items: start;
}

/* Beside the wheel: rows of one height, at least 88px, so that the logos of the first and last rows sit 94px or
   more from the wheel's center, level with the part of the top and bottom arcs that faces the rows. */
@media (min-width: 1100px) {
  .fm-utk-cards {
    grid-auto-rows: minmax(88px, 1fr);
  }

  .fm-utk-card {
    align-items: center;
  }
}

/* A logo on a white tile, as urbantk.org shows a project's logo, in light and dark. */
.fm-utk-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 0 0 1px var(--vp-c-divider);
  overflow: hidden;
}

.fm-utk-logo img {
  width: 82%;
  height: 82%;
  object-fit: contain;
}

.fm-utk-mono {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background: var(--fm-mono, var(--vp-c-brand-1));
  color: #fff;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: -0.02em;
}
</style>
