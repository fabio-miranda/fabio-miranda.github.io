<script setup lang="ts">
import { useData } from 'vitepress'

// The bio under the hero's name (frontmatter `bio`, one string per paragraph), then a line of plain links
// (frontmatter `links`).
const { frontmatter } = useData()
</script>

<template>
  <div v-if="frontmatter.bio" class="fm-bio">
    <p v-for="(paragraph, i) in frontmatter.bio" :key="i">{{ paragraph }}</p>
    <div v-if="frontmatter.links" class="fm-bio-links">
      <a v-for="link in frontmatter.links" :key="link.link" :href="link.link" target="_blank" rel="noopener">{{ link.text }}</a>
    </div>
  </div>
</template>

<style scoped>
.fm-bio {
  max-width: 860px;
  margin: 0 auto;
  text-align: left;
}

/* Sized so that, on a wide screen, the name, the bio and its links are as tall as the photo beside them (owner). */
.fm-bio p {
  margin: 6px 0 0;
  font-size: 12px;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.fm-bio-links {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 18px;
  margin-top: 4px;
}

.fm-bio-links a {
  color: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.6;
  text-decoration: none;
}

.fm-bio-links a:hover {
  text-decoration: underline;
}

@media (min-width: 960px) {
  .fm-bio {
    margin: 0;
  }
}
</style>
