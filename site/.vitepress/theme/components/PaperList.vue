<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { data as papers } from '@data/papers.data'
import PaperEntry from './PaperEntry.vue'

// The listed papers, newest first. `latest` shows only the home page's first few; otherwise every paper,
// grouped by year.
const props = defineProps<{ latest?: boolean }>()
const { theme } = useData()
const listed = computed(() => papers.filter((p) => p.listed))
const latestPapers = computed(() => listed.value.slice(0, theme.value.fm.papersOnHome as number))
const years = computed(() => {
  const groups = new Map<number, typeof papers>()
  for (const paper of listed.value) groups.set(paper.year, [...(groups.get(paper.year) ?? []), paper])
  return [...groups]
})
</script>

<template>
  <div class="fm-papers vp-raw">
    <template v-if="props.latest">
      <PaperEntry v-for="paper in latestPapers" :key="paper.key" :paper="paper" />
    </template>
    <template v-else>
      <section v-for="[year, entries] in years" :id="String(year)" :key="year" class="fm-papers-year">
        <h2>{{ year }}</h2>
        <PaperEntry v-for="paper in entries" :key="paper.key" :paper="paper" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.fm-papers > .utk-paper:first-child,
.fm-papers-year h2 + .utk-paper {
  border-top: 0;
}

.fm-papers-year {
  scroll-margin-top: calc(var(--vp-nav-height) + 16px);
}

.fm-papers-year h2 {
  margin: 36px 0 4px;
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--vp-c-brand-1);
}
</style>
