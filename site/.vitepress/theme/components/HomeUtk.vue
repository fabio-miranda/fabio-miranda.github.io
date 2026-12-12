<script setup lang="ts">
import HomeSection from './HomeSection.vue'
import UtkWheel from './UtkWheel.vue'

// The Urban Toolkit note (the slot, written in index.md), with the UTK wheel beside its title and text.
</script>

<template>
  <HomeSection id="urban-toolkit" title="The Urban Toolkit">
    <div class="fm-utk-text"><slot /></div>
    <template #aside>
      <UtkWheel />
    </template>
  </HomeSection>
</template>

<style scoped>
.fm-utk-text {
  max-width: var(--utk-text-max);
  font-size: 1.02rem;
  line-height: 1.75;
}

.fm-utk-text :deep(p) {
  margin: 0;
}
</style>
