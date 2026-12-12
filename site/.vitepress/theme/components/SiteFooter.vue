<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { theme } = useData()
const institutions = computed(() => theme.value.fm.institutions)
const year = new Date().getFullYear()
</script>

<template>
  <footer class="utk-footer">
    <div class="utk-container utk-footer-inner">
      <div class="utk-footer-logos">
        <a v-for="inst in institutions" :key="inst.name" :href="inst.url" target="_blank" rel="noopener" :aria-label="inst.name">
          <img :src="withBase(inst.logo)" :alt="inst.name" />
        </a>
      </div>
      <p class="utk-footer-meta">
        &copy; {{ year }} Fabio Miranda &middot;
        <a href="https://urbantk.org/" target="_blank" rel="noopener">The Urban Toolkit</a> &middot;
        <a href="https://github.com/fabio-miranda" target="_blank" rel="noopener">GitHub</a>
      </p>
    </div>
  </footer>
</template>

<style scoped>
.utk-footer {
  margin-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.utk-footer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding-top: 20px;
  padding-bottom: 20px;
  text-align: center;
}

.utk-footer a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.utk-footer a:hover {
  text-decoration-thickness: 2px;
}

.utk-footer-logos {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 28px;
}

.utk-footer-logos a {
  display: inline-flex;
  align-items: center;
  height: 48px;
  text-decoration: none;
}

.utk-footer-logos img {
  max-height: 44px;
  max-width: 180px;
  object-fit: contain;
}

.dark .utk-footer-logos img {
  filter: invert(1);
}

.utk-footer-meta {
  margin: 0;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}
</style>
