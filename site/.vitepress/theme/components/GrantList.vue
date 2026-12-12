<script setup lang="ts">
import { data as grants } from '@data/grants.data'

// Current and previous grants, newest first, in urbantk.org's funded-projects style plus the role.
</script>

<template>
  <ul class="utk-grants vp-raw">
    <li v-for="grant in grants" :key="grant.title">
      <template v-if="grant.name">
        <a v-if="grant.url" class="utk-grant-name" :href="grant.url" target="_blank" rel="noopener">{{ grant.name }}</a>
        <strong v-else class="utk-grant-name">{{ grant.name }}</strong>: {{ grant.title }}
      </template>
      <template v-else>
        <a v-if="grant.url" class="utk-grant-name" :href="grant.url" target="_blank" rel="noopener">{{ grant.title }}</a>
        <strong v-else class="utk-grant-name">{{ grant.title }}</strong>
      </template>
      <span class="utk-grant-meta">
        <span>
          {{ grant.funder }}
          <a v-if="grant.awardUrl" :href="grant.awardUrl" target="_blank" rel="noopener">#{{ grant.award }}</a>
        </span>
        <span v-if="grant.years">{{ grant.years }}</span>
        <span v-if="grant.total">Total: {{ grant.total }}</span>
        <span v-if="grant.share">Share: {{ grant.share }}</span>
        <span>{{ grant.role }}</span>
      </span>
    </li>
  </ul>
</template>

<style scoped>
.utk-grants {
  margin: 0;
  padding-left: 1.25rem;
  list-style: disc;
  line-height: 1.6;
  color: var(--vp-c-text-1);
}

.utk-grants li + li {
  margin-top: 10px;
}

.utk-grant-name {
  font-weight: 700;
  color: var(--vp-c-text-1);
}

a.utk-grant-name {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.utk-grant-meta {
  display: block;
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
}

.utk-grant-meta > span + span::before {
  content: '\00b7';
  margin: 0 8px;
}

.utk-grant-meta a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

a.utk-grant-name:hover,
.utk-grant-meta a:hover {
  text-decoration: underline;
}
</style>
