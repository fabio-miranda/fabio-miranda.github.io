<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as papers } from '@data/papers.data'
import PaperEntry from './PaperEntry.vue'

// A paper's own page, /publications/<slug>/: its entry, teaser and abstract, built from papers.bib.
const props = defineProps<{ slug: string }>()
const paper = computed(() => papers.find((p) => p.slug === props.slug)!)
const youtube = computed(() => {
  const match = paper.value.video?.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/)
  return match ? match[1] : null
})
</script>

<template>
  <div class="fm-paper-page vp-raw">
    <h1>{{ paper.title }}</h1>
    <PaperEntry class="fm-paper-page-entry" :paper="paper" :current="`/publications/${paper.slug}/`" />
    <img v-if="paper.teaser" class="fm-paper-teaser" :src="withBase(paper.teaser)" :alt="`${paper.title} teaser`" />
    <section v-if="paper.abstract" class="fm-paper-abstract">
      <h2>Abstract</h2>
      <p v-for="(paragraph, i) in paper.abstract.split('\n\n')" :key="i">{{ paragraph }}</p>
    </section>
    <div v-if="youtube" class="fm-paper-video">
      <iframe
        :src="`https://www.youtube-nocookie.com/embed/${youtube}`"
        :title="`${paper.title} video`"
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      />
    </div>
    <section v-if="paper.extras.length" class="fm-paper-extras">
      <h2>More</h2>
      <ul>
        <li v-for="extra in paper.extras" :key="extra.url">
          <a :href="extra.url.startsWith('/') ? withBase(extra.url) : extra.url">{{ extra.label }}</a>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.fm-paper-page h1 {
  margin: 0 0 4px;
  font-size: clamp(1.5rem, 3vw, 2rem);
  line-height: 1.2;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.fm-paper-page-entry {
  border-top: 0;
}

.fm-paper-page-entry :deep(.utk-paper-title) {
  display: none;
}

.fm-paper-teaser {
  display: block;
  max-width: 100%;
  max-height: 420px;
  margin: 12px auto 8px;
  border-radius: var(--utk-radius-sm);
}

.fm-paper-page h2 {
  margin: 28px 0 8px;
  font-size: 1.15rem;
  font-weight: 750;
  color: var(--vp-c-brand-1);
}

.fm-paper-abstract p {
  margin: 0 0 12px;
  line-height: 1.75;
  color: var(--vp-c-text-1);
}

.fm-paper-video {
  position: relative;
  margin-top: 24px;
  aspect-ratio: 16 / 9;
  border-radius: var(--utk-radius-sm);
  overflow: hidden;
}

.fm-paper-video iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

.fm-paper-extras ul {
  margin: 0;
  padding-left: 1.25rem;
  list-style: disc;
}

.fm-paper-extras a {
  color: var(--vp-c-brand-1);
}
</style>
