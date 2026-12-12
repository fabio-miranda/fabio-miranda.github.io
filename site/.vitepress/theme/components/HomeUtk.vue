<script setup lang="ts">
import { useData } from 'vitepress'
import HomeSection from './HomeSection.vue'
import LoopVideo from './LoopVideo.vue'
import UtkWheel from './UtkWheel.vue'

// The Urban Toolkit section: on the left the note (the slot, written in index.md) and the UTK wheel; on the
// right one of its tools, Curio, with a short clip of it in use (frontmatter `curio`).
interface Curio {
  kicker: string
  name: string
  text: string
  video: string
  poster: string
  label: string
  links: { text: string; link: string }[]
}

const { frontmatter } = useData()
const curio = frontmatter.value.curio as Curio | undefined
</script>

<template>
  <HomeSection id="urban-toolkit" title="The Urban Toolkit">
    <div class="fm-utk-text"><slot /></div>
    <UtkWheel />
    <template v-if="curio" #aside>
      <article class="fm-curio">
        <p class="fm-curio-kicker">{{ curio.kicker }}</p>
        <h3 class="fm-curio-name">{{ curio.name }}</h3>
        <p class="fm-curio-text">{{ curio.text }}</p>
        <LoopVideo :src="curio.video" :poster="curio.poster" :label="curio.label" :w="1280" :h="768" />
        <div class="fm-curio-links">
          <a v-for="link in curio.links" :key="link.link" class="utk-button" :href="link.link" target="_blank" rel="noopener">
            {{ link.text }}
          </a>
        </div>
      </article>
    </template>
  </HomeSection>
</template>

<style scoped>
.fm-utk-text {
  max-width: var(--utk-text-max);
  margin-bottom: 20px;
  font-size: 15px;
  line-height: 1.65;
}

.fm-utk-text :deep(p) {
  margin: 0;
}

.fm-curio {
  padding: 18px 20px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--utk-radius);
  background: var(--vp-c-bg-soft);
}

.fm-curio-kicker {
  margin: 0;
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.fm-curio-name {
  margin: 2px 0 6px;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
}

.fm-curio-text {
  margin: 0 0 14px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.fm-curio-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

/* The page's link rule outranks the shared button class, so the button's color and underline are set here. */
.fm-curio-links .utk-button {
  min-height: 32px;
  padding: 0 14px;
  color: var(--vp-c-text-1);
  font-size: 13px;
  text-decoration: none;
}

.fm-curio-links .utk-button:hover {
  color: var(--vp-c-brand-1);
}
</style>
