<script setup lang="ts">
import { useData, withBase } from 'vitepress'

// The photo in the home page hero's image slot (frontmatter `hero.photo`).
const { frontmatter } = useData()
</script>

<template>
  <img
    v-if="frontmatter.hero?.photo"
    class="fm-photo"
    :src="withBase(frontmatter.hero.photo)"
    :alt="frontmatter.hero.name"
    width="882"
    height="800"
  />
</template>

<style scoped>
.fm-photo {
  display: block;
  width: 100%;
  max-width: 220px;
  height: auto;
  margin: 0 auto;
  border-radius: 20px;
  box-shadow: var(--utk-shadow);
}

@media (min-width: 640px) {
  .fm-photo {
    max-width: 280px;
  }
}

@media (min-width: 960px) {
  .fm-photo {
    max-width: 340px;
    margin: 0 0 0 auto;
  }
}
</style>
