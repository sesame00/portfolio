<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../projects'

const router = useRouter()
const storageKey = 'sammy-portfolio:favorites'
function readFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    return Array.isArray(saved) ? projects.map(p => p.id).filter(id => saved.includes(id)) : []
  } catch {
    return []
  }
}
const favorites = ref(readFavorites())
function toggleFavorite(id) {
  favorites.value = favorites.value.includes(id)
    ? favorites.value.filter(item => item !== id)
    : [...favorites.value, id]
  try {
    localStorage.setItem(storageKey, JSON.stringify(favorites.value))
  } catch { /* 儲存空間不可用時仍可操作目前列表。 */ }
}
function viewDetail(id) {
  router.push({ name: 'project', params: { id } })
}
</script>

<template>
  <section class="shell inner projects"><div class="kicker">作品列表</div>
    <div class="section-head"><h1 class="display">Selected work<span>.</span></h1><span aria-live="polite">♥ 已收藏 {{ favorites.length }} 件</span></div>
    <div class="cards"><ProjectCard v-for="project in projects" :key="project.id" :project="project"
      :favorite="favorites.includes(project.id)" @view-detail="viewDetail" @toggle-favorite="toggleFavorite" /></div>
  </section>
</template>
