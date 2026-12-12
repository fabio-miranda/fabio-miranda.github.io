<script setup lang="ts">
import { withBase } from 'vitepress'

// A home page section in urbantk.org's style: the title, its short gradient rule, the content, and an
// optional "all" link at the end.
const props = defineProps<{ id: string; title: string; more?: string; moreText?: string }>()
const moreHref = props.more ? (props.more.startsWith('http') ? props.more : withBase(props.more)) : null
</script>

<template>
  <section :id="id" class="utk-section fm-section">
    <div class="utk-container">
      <header class="utk-section-header vp-raw">
        <h2 class="utk-section-title">{{ title }}</h2>
        <div class="utk-section-divider" aria-hidden="true" />
      </header>
      <slot />
      <a v-if="moreHref" class="utk-link-more" :href="moreHref">{{ moreText ?? 'See all' }} &rarr;</a>
    </div>
  </section>
</template>

<style scoped>
.fm-section {
  scroll-margin-top: var(--vp-nav-height);
}
</style>
