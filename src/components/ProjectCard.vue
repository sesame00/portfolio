<script setup>
defineProps({
  project: { type: Object, required: true },
  favorite: Boolean,
})
const emit = defineEmits(['view-detail', 'toggle-favorite'])
</script>

<template>
  <article class="project card">
    <div class="book-cover" :class="project.id">{{ project.english }}</div>
    <h2>{{ project.name }}</h2><p>{{ project.summary }}</p>
    <div class="actions"><button class="button solid" @click="emit('view-detail', project.id)">查看作品 ↗</button>
      <button class="button" :aria-pressed="favorite" @click="emit('toggle-favorite', project.id)">{{ favorite ? '♥ 已收藏' : '♡ 收藏' }}</button>
    </div>
  </article>
</template>
