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
  font-size: 15px;
  line-height: 1.65;
}

.fm-utk-text :deep(p) {
  margin: 0;
}
</style>
