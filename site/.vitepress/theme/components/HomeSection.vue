<script setup lang="ts">
import { withBase } from 'vitepress'

// A home page section in urbantk.org's style: the title, its short gradient rule, the content, and an
// optional "all" link at the end. An `aside` slot takes the right half on wide screens.
const props = defineProps<{ id: string; title: string; more?: string; moreText?: string }>()
const moreHref = props.more ? (props.more.startsWith('http') ? props.more : withBase(props.more)) : null
</script>

<template>
  <section :id="id" class="utk-section fm-section">
    <div class="utk-container" :class="{ 'fm-section-split': $slots.aside }">
      <div class="fm-section-body">
        <header class="utk-section-header vp-raw">
          <h2 class="utk-section-title">{{ title }}</h2>
          <div class="utk-section-divider" aria-hidden="true" />
        </header>
        <slot />
        <a v-if="moreHref" class="utk-link-more" :href="moreHref">{{ moreText ?? 'See all' }} &rarr;</a>
      </div>
      <slot name="aside" />
    </div>
  </section>
</template>

<style scoped>
.fm-section {
  scroll-margin-top: var(--vp-nav-height);
}

.fm-section-split {
  display: grid;
  gap: 24px;
}

@media (min-width: 960px) {
  .fm-section-split {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 40px;
    align-items: start;
  }
}
</style>
