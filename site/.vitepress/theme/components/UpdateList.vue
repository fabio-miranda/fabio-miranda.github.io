<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { data as updates } from '@data/news.data'

// Recent updates, newest first: the first few show, the rest open in place. Each month's name heads its
// first row only. An update with a link is a link as a whole.
const { theme } = useData()
const open = ref(false)
const limit = computed(() => theme.value.fm.newsOnHome as number)
const rows = computed(() =>
  updates.map((update, i) => ({ ...update, showDate: i === 0 || updates[i - 1].date !== update.date })),
)
const shown = computed(() => (open.value ? rows.value : rows.value.slice(0, limit.value)))
</script>

<template>
  <div class="fm-updates vp-raw">
    <ol>
      <li v-for="(update, i) in shown" :key="i" :class="{ 'fm-update--first': update.showDate }">
        <time :datetime="update.date" :class="{ 'fm-update-repeat': !update.showDate }">{{ update.label }}</time>
        <a v-if="update.link" class="fm-update-text fm-update-link" :href="update.link"
          ><span v-html="update.html" /><span class="fm-update-arrow" aria-hidden="true">&rarr;</span></a
        >
        <span v-else class="fm-update-text" v-html="update.html" />
      </li>
    </ol>
    <button v-if="rows.length > limit" type="button" class="utk-button fm-updates-toggle" @click="open = !open">
      {{ open ? 'Show fewer updates' : `Show all updates (${rows.length})` }}
    </button>
  </div>
</template>

<style scoped>
.fm-updates ol {
  margin: 0;
  padding: 0;
  list-style: none;
}

.fm-updates li {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2px;
  padding: 6px 0;
}

.fm-update--first {
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 12px !important;
}

.fm-updates li:first-child {
  border-top: 0;
}

.fm-updates time {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.fm-update-repeat {
  display: none;
}

.fm-update-text {
  line-height: 1.6;
  color: var(--vp-c-text-1);
}

a.fm-update-link {
  text-decoration: none;
  transition: color 0.2s;
}

a.fm-update-link:hover {
  color: var(--vp-c-brand-1);
}

.fm-update-arrow {
  margin-left: 6px;
  color: var(--vp-c-brand-1);
  font-weight: 700;
}

.fm-updates-toggle {
  margin-top: 20px;
  cursor: pointer;
}

@media (min-width: 640px) {
  .fm-updates li {
    grid-template-columns: 150px minmax(0, 1fr);
    gap: 16px;
  }

  .fm-update-repeat {
    display: block;
    visibility: hidden;
  }
}
</style>
