<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as wheelData } from '@data/wheel.data'
import HomeSection from './HomeSection.vue'
import LoopVideo from './LoopVideo.vue'
import UtkWheel from './UtkWheel.vue'

// The Urban Toolkit section, kept short (owner): UTK on the left (its note is the slot, written in index.md, with
// its links), the UTK wheel beside it, and one row per category the home page shows, stacked as tall as the
// wheel (owner). On a wide screen an arrow joins each row to its category's arc, drawn once the page is laid out
// (frontmatter `utk` and `cards`). Each row's clip or picture is a small thumbnail of the same size.
interface Link {
  text: string
  link: string
}
interface Card {
  // A category id from urbantk.org's categories.yaml: the arc the row's arrow starts from.
  category: string
  name: string
  text: string
  links: Link[]
  video?: string
  poster?: string
  label?: string
  image?: string
  alt?: string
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
const utk = frontmatter.value.utk as { name: string; links: Link[] }
const cards = (frontmatter.value.cards ?? []) as Card[]

const grid = ref<HTMLElement | null>(null)
const main = ref<HTMLElement | null>(null)
const wheel = ref<{ $el: HTMLElement } | null>(null)
// Each row's name: where its arrow points.
const targets: (HTMLElement | null)[] = []
const arrows = ref<Arrow[]>([])

const TAU = 2 * Math.PI
const fixed = (v: number) => v.toFixed(1)

// The direction from the wheel to a row, moved onto the row's arc (a little in from its ends) when it points
// past it, so the arrow leaves the arc on the side that faces the row.
function onArc(angle: number, a0: number, a1: number): number {
  const lo = a0 + 0.15
  const hi = a1 - 0.15
  let a = angle
  while (a < lo) a += TAU
  while (a >= lo + TAU) a -= TAU
  if (a <= hi) return a
  return a - hi < lo + TAU - a ? hi : lo
}

function draw() {
  const box = grid.value?.getBoundingClientRect()
  const left = main.value?.getBoundingClientRect()
  const w = wheel.value?.$el?.getBoundingClientRect()
  if (!wheelData || !box || !left || !w || !window.matchMedia(WIDE).matches) {
    arrows.value = []
    return
  }
  const cx = w.left + w.width / 2 - box.left
  const cy = w.top + w.height / 2 - box.top
  const r = wheelData.outer * w.width + 3
  arrows.value = cards.flatMap((card, i) => {
    const arc = wheelData!.arcs.find((a) => a.id === card.category)
    const target = targets[i]
    if (!arc || !target) return []
    const t = target.getBoundingClientRect()
    const tx = t.left - box.left - 6
    const ty = t.top + t.height / 2 - box.top
    const angle = onArc(Math.atan2(ty - cy, tx - cx), arc.a0, arc.a1)
    const sx = cx + r * Math.cos(angle)
    const sy = cy + r * Math.sin(angle)
    // It leaves the arc sideways, climbs or drops in the gap between the wheel and the rows, and comes in level
    // with the name.
    const gx = (left.right - box.left + tx) / 2
    const ex = tx - 8
    const d = `M${fixed(sx)} ${fixed(sy)} C${fixed(gx)} ${fixed(sy)} ${fixed(gx)} ${fixed(ty)} ${fixed(ex)} ${fixed(ty)}`
    const head = `M${fixed(tx)} ${fixed(ty)} L${fixed(tx - 9)} ${fixed(ty - 5)} L${fixed(tx - 9)} ${fixed(ty + 5)} Z`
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
      <article ref="main" class="fm-utk-main">
        <div class="fm-utk-about">
          <h3 class="fm-utk-name">{{ utk.name }}</h3>
          <div class="fm-utk-text"><slot /></div>
          <div class="fm-utk-links">
            <a v-for="link in utk.links" :key="link.link" :href="link.link" target="_blank" rel="noopener">{{ link.text }}</a>
          </div>
        </div>
        <UtkWheel ref="wheel" class="fm-utk-wheel" />
      </article>
      <div class="fm-utk-cards">
        <article v-for="(card, i) in cards" :key="card.category" class="fm-utk-card">
          <div>
            <h3 :ref="(el) => (targets[i] = el as HTMLElement | null)" class="fm-utk-name">{{ card.name }}</h3>
            <p class="fm-utk-text">{{ card.text }}</p>
            <div class="fm-utk-links">
              <a v-for="link in card.links" :key="link.link" :href="link.link" target="_blank" rel="noopener">{{ link.text }}</a>
            </div>
          </div>
          <LoopVideo v-if="card.video" :src="card.video" :poster="card.poster ?? ''" :label="card.label ?? card.name" :w="750" :h="608" />
          <img v-else-if="card.image" class="fm-utk-picture" :src="withBase(card.image)" :alt="card.alt ?? card.name" width="960" height="540" loading="lazy" />
        </article>
      </div>
    </div>
  </HomeSection>
</template>

<style scoped>
/* The wheel's size, which is also the height of the three rows beside it: three 70px rows and two 6px gaps. */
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

/* From WIDE up, the rows sit to the right, with room between them and the wheel for the arrows. */
@media (min-width: 1100px) {
  .fm-utk {
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 56px;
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

/* Plain links, centered under their text (owner). The page's link rule outranks a plain class, so the color
   and underline are set here. */
.fm-utk-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0 16px;
  margin-top: 2px;
}

.fm-utk-links a {
  color: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.45;
  text-decoration: none;
}

.fm-utk-links a:hover {
  text-decoration: underline;
}

/* Capped so that, when the rows go under the wheel on a narrower screen, each thumbnail stays near its text. */
.fm-utk-cards {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 600px;
}

.fm-utk-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 86px;
  gap: 12px;
  align-items: center;
  min-height: 70px;
}

/* The thumbnails: the clips at their own shape, the picture cropped to it, all 86x70. */
.fm-utk-card :deep(.fm-loop) {
  border-radius: var(--utk-radius-sm);
}

.fm-utk-card :deep(.fm-loop-toggle) {
  right: 3px;
  bottom: 3px;
  padding: 4px;
}

.fm-utk-card :deep(.fm-loop-toggle svg) {
  width: 10px;
  height: 10px;
}

.fm-utk-picture {
  display: block;
  width: 86px;
  height: 70px;
  object-fit: cover;
  object-position: left center;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--utk-radius-sm);
}
</style>
