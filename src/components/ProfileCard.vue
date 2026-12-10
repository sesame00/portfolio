<script setup>
import avatar from '../assets/avatar-cutout.png'

import travel from '../assets/travel.png'
import reading from '../assets/reading.png'
import walks from '../assets/walks.png'
import sports from '../assets/sports.png'

const tags = ['#狗派', '#耐心', '#行動派', '#ISFJ']
const hobbies = [
  [travel, '旅遊', 'Travel'], [reading, '閱讀', 'Reading'],
  [walks, '城市漫步', 'City walks'], [sports, '球類運動', 'Ball games'],
]
</script>

<template>
  <section class="hero">
    <img class="portrait" :src="avatar" alt="Sammy Yang 戴著墨鏡微笑的半身人像">
    <p class="motto">“ Carpe diem,<br>quam minimum<br>credula postero ”</p>
    <div class="cover">
      <h1>Sammy<br>Yang</h1>

      <p class="role">前端宇宙探索中…</p>
      <RouterLink class="button solid explore" to="/projects">探索作品集 <span>↗</span></RouterLink>
    </div>
  </section>
  <section class="about"><div class="shell about-grid">
    <h2 class="display">About me.</h2>
    <div><p>你好，我是 Sammy Yang，正一步步探索前端開發的世界，享受把結構邏輯、元件互動與視覺美感拼湊成完整體驗的過程。身為行動派的 ISFJ，習慣用耐心與務實的態度推進每個目標，就像在旅遊、閱讀、城市漫步與球類運動中一樣，享受專注當下並累積屬於自己的風景。</p>
      <ul class="tags" aria-label="性格標籤"><li v-for="tag in tags" :key="tag">{{ tag }}</li></ul>
    </div>
  </div></section>
  <section class="shell interests"><h2 lang="en">Interests</h2>
    <ul class="hobbies"><li v-for="[icon, name, en] in hobbies" :key="name"><img :src="icon" alt="" loading="lazy"><div>{{ name }}<small>{{ en }}</small></div></li></ul>
  </section>
</template>
