<script setup>
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div class="site" :class="{ sand: $route.path.startsWith('/projects') }">
  <a class="skip" href="#main" @click.prevent="$refs.content.focus()">跳至主要內容</a>
  <NavBar />
  <main id="main" ref="content" tabindex="-1"><RouterView /></main>
  </div>
</template>
