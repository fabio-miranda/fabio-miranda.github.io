<script setup lang="ts">
import { data as wheel } from '@data/wheel.data'
import { SIZE, CENTER_R, LABEL_SIZE } from '../node/wheel-size'

// The Urban Toolkit wheel: the UTK logo in the middle and one arc per urbantk.org category, each opening
// urbantk.org's papers in that category. Each arc is its own full-size layer inside an HTML link, and only the
// arc's shape takes the pointer, so the links stay plain HTML (VitePress reads every link on the page, and
// SVG links lack the fields it reads).
const C = SIZE / 2
</script>

<template>
  <div class="fm-wheel">
    <template v-if="wheel">
      <a
        v-for="arc in wheel.arcs"
        :key="arc.id"
        class="fm-wheel-arc"
        :href="arc.url"
        :title="`${arc.label} papers on urbantk.org`"
        :aria-label="`${arc.label} papers on urbantk.org`"
        :style="{
          '--f-l': arc.fillLight,
          '--f-d': arc.fillDark,
          '--h-l': arc.hoverLight,
          '--h-d': arc.hoverDark,
          '--i-l': arc.inkLight,
          '--i-d': arc.inkDark,
        }"
      >
        <svg :viewBox="`0 0 ${SIZE} ${SIZE}`" aria-hidden="true">
          <path class="fm-wheel-sector" :d="arc.d" />
          <text class="fm-wheel-label" text-anchor="middle" :font-size="LABEL_SIZE">
            <tspan
              v-for="(line, i) in arc.lines"
              :key="i"
              :x="arc.x"
              :y="arc.y + (i - (arc.lines.length - 1) / 2) * LABEL_SIZE * 1.1 + LABEL_SIZE * 0.35"
            >{{ line }}</tspan>
          </text>
        </svg>
      </a>
    </template>
    <a
      class="fm-wheel-center"
      :href="wheel?.home ?? 'https://urbantk.org/'"
      aria-label="The Urban Toolkit"
      :style="{
        left: `${((C - CENTER_R) / SIZE) * 100}%`,
        top: `${((C - CENTER_R) / SIZE) * 100}%`,
        width: `${((2 * CENTER_R) / SIZE) * 100}%`,
      }"
    >
      <img :src="wheel?.center ?? 'https://urbantk.org/media/brand/utk-circle.webp'" alt="The Urban Toolkit" />
    </a>
  </div>
</template>

<style scoped>
.fm-wheel {
  position: relative;
  width: 100%;
  max-width: 260px;
  aspect-ratio: 1;
  margin: 0 auto;
  container-type: inline-size;
}

.fm-wheel-arc {
  position: absolute;
  inset: 0;
  pointer-events: none;
  text-decoration: none;
}

.fm-wheel-arc svg {
  display: block;
  width: 100%;
  height: 100%;
}

.fm-wheel-sector,
.fm-wheel-label {
  pointer-events: visiblePainted;
  cursor: pointer;
}

.fm-wheel-sector {
  fill: var(--f-l);
  transition: fill 0.2s ease;
}

.dark .fm-wheel-sector {
  fill: var(--f-d);
}

.fm-wheel-arc:hover .fm-wheel-sector,
.fm-wheel-arc:focus-visible .fm-wheel-sector {
  fill: var(--h-l);
}

.dark .fm-wheel-arc:hover .fm-wheel-sector,
.dark .fm-wheel-arc:focus-visible .fm-wheel-sector {
  fill: var(--h-d);
}

.fm-wheel-arc:focus-visible {
  outline: none;
}

.fm-wheel-label {
  fill: var(--i-l);
  font-weight: 800;
  letter-spacing: 0.03em;
}

.dark .fm-wheel-label {
  fill: var(--i-d);
}

.fm-wheel-center {
  position: absolute;
  aspect-ratio: 1;
  border-radius: 50%;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 0 0 1.5px var(--vp-c-divider);
  transition: transform 0.2s ease;
}

.fm-wheel-center:hover {
  transform: scale(1.03);
}

.fm-wheel-center img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

@media (prefers-reduced-motion: reduce) {
  .fm-wheel-sector,
  .fm-wheel-center {
    transition: none;
  }
}
</style>
