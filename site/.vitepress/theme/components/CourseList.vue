<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as courses } from '@data/courses.data'

// Courses, newest term first, from each course page's frontmatter. `latest` shows only the home page's few.
const props = defineProps<{ latest?: boolean }>()
const { theme } = useData()
const shown = computed(() => (props.latest ? courses.slice(0, theme.value.fm.coursesOnHome as number) : courses))
// The card shows the code and term on their own line, so its title leaves them out.
const name = (course: (typeof courses)[number]) =>
  course.title.replace(`${course.code} - `, '').replace(` (${course.term})`, '')
</script>

<template>
  <ul class="fm-courses vp-raw">
    <li v-for="course in shown" :key="course.url">
      <a :href="withBase(course.url)">
        <span class="fm-course-code">{{ course.code }}</span>
        <span class="fm-course-title">{{ name(course) }}</span>
        <span class="fm-course-term">{{ course.term }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.fm-courses {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* vp-raw does not stop the page's list spacing here, which pushed every card but the first down. */
.fm-courses > li + li {
  margin-top: 0;
}

.fm-courses a {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-areas:
    'code term'
    'title title';
  gap: 2px 12px;
  height: 100%;
  padding: 7px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--utk-radius);
  background: var(--vp-c-bg-soft);
  color: inherit;
  text-decoration: none;
  transition: border-color 0.25s, transform 0.25s;
}

.fm-courses a:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.fm-course-code {
  grid-area: code;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.fm-course-term {
  grid-area: term;
  justify-self: end;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.fm-course-title {
  grid-area: title;
  font-size: 1rem;
  line-height: 1.45;
  font-weight: 650;
  color: var(--vp-c-text-1);
}
</style>
