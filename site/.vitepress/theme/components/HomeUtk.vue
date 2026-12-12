<script setup lang="ts">
import HomeSection from './HomeSection.vue'
import UtkWheel from './UtkWheel.vue'

// The Urban Toolkit note (the slot, written in index.md) beside the UTK wheel.
</script>

<template>
  <HomeSection id="urban-toolkit" title="The Urban Toolkit">
    <div class="fm-utk">
      <div class="fm-utk-text"><slot /></div>
      <UtkWheel class="fm-utk-wheel" />
    </div>
  </HomeSection>
</template>

<style scoped>
.fm-utk {
  display: grid;
  gap: 20px;
  align-items: center;
}

.fm-utk-text {
  max-width: var(--utk-text-max);
  font-size: 1.02rem;
  line-height: 1.75;
}

.fm-utk-text :deep(p) {
  margin: 0;
}

@media (min-width: 768px) {
  .fm-utk {
    grid-template-columns: minmax(0, 1fr) 300px;
    gap: 32px;
  }
}
</style>
