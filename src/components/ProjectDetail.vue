<script setup>
defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <article class="detail">
    <div class="book-cover" :class="project.id">{{ project.english }}</div>
    <div><div class="kicker">作品詳情</div><h1>{{ project.name }}</h1><p>{{ project.summary }}</p>
      <p>{{ project.description }}</p>
      <ul class="tags"><li v-for="tag in project.tags" :key="tag">{{ tag }}</li></ul>
      <div class="actions"><a class="button solid" :href="project.demo">Demo ↗</a><a class="button" :href="project.github">GitHub ↗</a></div>
    </div>
  </article>
</template>
