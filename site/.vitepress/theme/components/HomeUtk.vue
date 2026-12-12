<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as wheelData } from '@data/wheel.data'
import HomeSection from './HomeSection.vue'
import LoopVideo from './LoopVideo.vue'
import UtkWheel from './UtkWheel.vue'

// The Urban Toolkit section: UTK on the left (its note is the slot, written in index.md, then its links and the
// UTK wheel), and on the right one card per category the home page shows. On a wide screen an arrow joins each
// card to its category's arc on the wheel, drawn once the page is laid out, and the cards span the height of
// UTK's column, from its name to the wheel's foot (owner) (frontmatter `utk` and `cards`). Clips are cut at
// 750x608 and pictures are 16:9, the shapes the media column is sized for.
interface Link {
  text: string
  link: string
}
interface Card {
  // A category id from urbantk.org's categories.yaml: the arc the card's arrow starts from.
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

const { frontmatter } = useData()
const utk = frontmatter.value.utk as { name: string; links: Link[] }
const cards = (frontmatter.value.cards ?? []) as Card[]

const grid = ref<HTMLElement | null>(null)
const main = ref<HTMLElement | null>(null)
const wheel = ref<{ $el: HTMLElement } | null>(null)
// Each card's name: where its arrow points.
const targets: (HTMLElement | null)[] = []
const arrows = ref<Arrow[]>([])

const TAU = 2 * Math.PI
const fixed = (v: number) => v.toFixed(1)

// The direction from the wheel to a card, moved onto the card's arc (a little in from its ends) when it points
// past it, so the arrow leaves the arc on the side that faces the card.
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
  if (!wheelData || !box || !left || !w || !window.matchMedia('(min-width: 960px)').matches) {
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
    const tx = t.left - box.left - 8
    const ty = t.top + t.height / 2 - box.top
    const angle = onArc(Math.atan2(ty - cy, tx - cx), arc.a0, arc.a1)
    const sx = cx + r * Math.cos(angle)
    const sy = cy + r * Math.sin(angle)
    // It leaves the arc sideways, climbs or drops in the gap between the columns (clear of the note), and comes
    // in level with the name.
    const gx = (left.right - box.left + tx) / 2
    const ex = tx - 9
    const d = `M${fixed(sx)} ${fixed(sy)} C${fixed(gx)} ${fixed(sy)} ${fixed(gx)} ${fixed(ty)} ${fixed(ex)} ${fixed(ty)}`
    const head = `M${fixed(tx)} ${fixed(ty)} L${fixed(tx - 10)} ${fixed(ty - 5.5)} L${fixed(tx - 10)} ${fixed(ty + 5.5)} Z`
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
        <h3 class="fm-utk-name">{{ utk.name }}</h3>
        <div class="fm-utk-text"><slot /></div>
        <div class="fm-utk-links">
          <a v-for="link in utk.links" :key="link.link" :href="link.link" target="_blank" rel="noopener">{{ link.text }}</a>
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
.fm-utk {
  position: relative;
  display: grid;
  gap: 24px;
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
  stroke-width: 2;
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

/* UTK on the left, the cards on the right, close together (owner), with room between them for the arrows. The
   cards set the section's height, and the wheel grows into what UTK's note leaves of it (up to the column's
   width), so the cards end level with the wheel's foot (owner). */
@media (min-width: 960px) {
  .fm-utk {
    grid-template-columns: minmax(0, 330px) minmax(0, 1fr);
    column-gap: 72px;
  }

  .fm-utk-main {
    display: flex;
    flex-direction: column;
  }

  .fm-utk-main > .fm-utk-links {
    margin-bottom: 12px;
  }

  .fm-utk-main .fm-utk-wheel {
    flex: 1 1 0;
    width: auto;
    min-height: 0;
    max-width: 100%;
    max-height: 330px;
    margin: auto auto 0;
  }
}

.fm-utk-name {
  margin: 0 0 2px;
  border: 0;
  padding: 0;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.25;
}

.fm-utk-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.fm-utk-text :deep(p) {
  margin: 0;
  font-size: inherit;
  line-height: inherit;
}

.fm-utk-wheel {
  max-width: 330px;
  margin: 16px auto;
}

/* Plain links, centered under their text (owner). The page's link rule outranks a plain class, so the color
   and underline are set here. */
.fm-utk-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2px 20px;
  margin-top: 4px;
}

.fm-utk-links a {
  color: var(--vp-c-brand-1);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.fm-utk-links a:hover {
  text-decoration: underline;
}

.fm-utk-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fm-utk-card {
  display: grid;
  gap: 12px;
}

@media (min-width: 640px) {
  .fm-utk-card {
    /* The media column shrinks with the card on a narrower laptop screen, so the text keeps a readable width. */
    grid-template-columns: minmax(0, 1fr) clamp(150px, 28%, 190px);
    gap: 16px;
    align-items: center;
  }
}

.fm-utk-picture {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--utk-radius);
}
</style>
