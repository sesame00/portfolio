<script setup>
defineProps({ skill: { type: Object, required: true } })
</script>

<template>
  <article class="skill"><div class="rating"><h2>{{ skill.name }}</h2>
    <span class="stars" role="img" :aria-label="skill.level + ' 顆星，滿分 5 顆'">{{ '★'.repeat(skill.level) }}{{ '☆'.repeat(5 - skill.level) }}</span></div>
    <p>{{ skill.description }}</p>
  </article>
</template>
