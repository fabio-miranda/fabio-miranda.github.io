<script setup lang="ts">
import { useData } from 'vitepress'

// The bio under the hero's name and role (frontmatter `bio`, one string per paragraph).
const { frontmatter } = useData()
</script>

<template>
  <div v-if="frontmatter.bio" class="fm-bio">
    <p v-for="(paragraph, i) in frontmatter.bio" :key="i">{{ paragraph }}</p>
  </div>
</template>

<style scoped>
.fm-bio {
  max-width: 860px;
  margin: 0 auto;
  text-align: left;
}

/* Sized so that, on a wide screen, the name and the bio are as tall as the photo beside them (owner). */
.fm-bio p {
  margin: 12px 0 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

@media (min-width: 960px) {
  .fm-bio {
    margin: 0;
  }
}
</style>
