<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '../projects'
import ProjectDetail from '../components/ProjectDetail.vue'

const route = useRoute()
const project = computed(() => projects.find(item => item.id === route.params.id))
</script>

<template>
  <section class="shell inner">
    <RouterLink class="back" to="/projects">← 回作品列表</RouterLink>
    <ProjectDetail v-if="project" :project="project" />
    <h1 v-else>找不到這件作品</h1>
  </section>
</template>
