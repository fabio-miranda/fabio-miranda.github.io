<script setup lang="ts">
import { computed } from 'vue'
import { data as updates } from '@data/news.data'

// Every update, newest first, in a frame that scrolls. Each month's name heads its first row only. An update
// with a link is a link as a whole.
const rows = computed(() =>
  updates.map((update, i) => ({ ...update, showDate: i === 0 || updates[i - 1].date !== update.date })),
)
</script>

<template>
  <div class="fm-updates vp-raw" tabindex="0" role="region" aria-label="Recent updates">
    <ol>
      <li v-for="(update, i) in rows" :key="i" :class="{ 'fm-update--first': update.showDate }">
        <time :datetime="update.date" :class="{ 'fm-update-repeat': !update.showDate }">{{ update.label }}</time>
        <a v-if="update.link" class="fm-update-text fm-update-link" :href="update.link"
          ><span v-html="update.html" /><span class="fm-update-arrow" aria-hidden="true">&rarr;</span></a
        >
        <span v-else class="fm-update-text" v-html="update.html" />
      </li>
    </ol>
  </div>
</template>

<style scoped>
.fm-updates {
  max-height: 340px;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 2px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--utk-radius);
  background: var(--vp-c-bg-soft);
}

.fm-updates:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.fm-updates ol {
  margin: 0;
  padding: 0;
  list-style: none;
}

.fm-updates li {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2px;
  padding: 3px 0;
}

.fm-update--first {
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 8px !important;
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
  font-size: 0.95rem;
  line-height: 1.55;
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

@media (min-width: 640px) {
  .fm-updates li {
    grid-template-columns: 130px minmax(0, 1fr);
    gap: 14px;
  }

  .fm-updates time {
    padding-top: 2px;
  }

  .fm-update-repeat {
    display: block;
    visibility: hidden;
  }
}
</style>
