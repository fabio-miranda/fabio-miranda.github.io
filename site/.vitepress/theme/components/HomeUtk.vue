<script setup lang="ts">
import { useData } from 'vitepress'
import HomeSection from './HomeSection.vue'
import LoopVideo from './LoopVideo.vue'
import UtkWheel from './UtkWheel.vue'

// The Urban Toolkit section: three cards side by side. The first is the toolkit itself (its note is the slot,
// written in index.md, with the UTK wheel); the others are two of its tools, each with a short clip
// (frontmatter `utk` and `tools`). Every clip is cut at 750x608, so the cards line up.
interface Link {
  text: string
  link: string
}
interface Card {
  kicker: string
  name: string
  links: Link[]
}
interface Tool extends Card {
  text: string
  video: string
  poster: string
  label: string
}

const { frontmatter } = useData()
const utk = frontmatter.value.utk as Card
const tools = (frontmatter.value.tools ?? []) as Tool[]
</script>

<template>
  <HomeSection id="urban-toolkit" title="The Urban Toolkit">
    <div class="fm-tools">
      <article class="fm-tool">
        <p class="fm-tool-kicker">{{ utk.kicker }}</p>
        <h3 class="fm-tool-name">{{ utk.name }}</h3>
        <div class="fm-tool-text"><slot /></div>
        <UtkWheel class="fm-tool-media" />
        <div class="fm-tool-links">
          <a v-for="link in utk.links" :key="link.link" class="utk-button" :href="link.link" target="_blank" rel="noopener">{{ link.text }}</a>
        </div>
      </article>
      <article v-for="tool in tools" :key="tool.name" class="fm-tool">
        <p class="fm-tool-kicker">{{ tool.kicker }}</p>
        <h3 class="fm-tool-name">{{ tool.name }}</h3>
        <p class="fm-tool-text">{{ tool.text }}</p>
        <LoopVideo class="fm-tool-media" :src="tool.video" :poster="tool.poster" :label="tool.label" :w="750" :h="608" />
        <div class="fm-tool-links">
          <a v-for="link in tool.links" :key="link.link" class="utk-button" :href="link.link" target="_blank" rel="noopener">{{ link.text }}</a>
        </div>
      </article>
    </div>
  </HomeSection>
</template>

<style scoped>
.fm-tools {
  display: grid;
  gap: 20px;
}

@media (min-width: 960px) {
  .fm-tools {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* Each card stretches to its row's height and its text takes the slack, so the pictures and buttons line up. */
.fm-tool {
  display: flex;
  flex-direction: column;
  padding: 18px 20px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--utk-radius);
  background: var(--vp-c-bg-soft);
}

.fm-tool-kicker {
  margin: 0;
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.fm-tool-name {
  margin: 2px 0 6px;
  border: 0;
  padding: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
}

.fm-tool-text {
  flex: 1;
  margin: 0 0 14px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.fm-tool-text :deep(p) {
  margin: 0;
  font-size: inherit;
  line-height: inherit;
}

.fm-tool-media {
  margin: 0 auto;
}

.fm-tool-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

/* The page's link rule outranks the shared button class, so the button's color and underline are set here. */
.fm-tool-links .utk-button {
  min-height: 32px;
  padding: 0 14px;
  color: var(--vp-c-text-1);
  font-size: 13px;
  text-decoration: none;
}

.fm-tool-links .utk-button:hover {
  color: var(--vp-c-brand-1);
}
</style>
