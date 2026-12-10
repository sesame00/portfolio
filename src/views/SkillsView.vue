<script setup>
import SkillCard from '../components/SkillCard.vue'

const skills = [
  { name: 'Vue', level: 3, description: '熟悉元件拆分、props 傳遞、emits 事件溝通與路由參數應用。' },
  { name: 'JavaScript', level: 3, description: '理解陣列操作、條件判斷與事件流程，能處理常見的前端互動邏輯。' },
  { name: 'HTML', level: 3, description: '熟悉語意化標籤與無障礙結構，讓網頁骨架清楚好維護。' },
  { name: 'CSS3 & RWD', level: 4, description: '掌握 Flexbox、Grid 與響應式排版，能在不同螢幕尺寸維持版面節奏。' },
  { name: '英文', level: 4, description: '具備流暢的英文閱讀與理解能力，能直接查閱官方技術文件與開發資源。' },
  { name: '時間管理', level: 5, description: '善於拆解任務優先順序與掌握開發進度，確保每個階段如期推進。' },
]
</script>

<template>
  <section class="shell skills"><h1 class="display">Skill set</h1>
    <div class="skill-grid"><SkillCard v-for="skill in skills" :key="skill.name" :skill="skill" /></div>
  </section>
</template>
