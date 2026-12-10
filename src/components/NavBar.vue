<template>
  <header class="shell mast">
    <RouterLink class="brand" to="/" aria-label="Sammy Yang 首頁"><span>Sammy<br>Yang</span></RouterLink>
    <nav aria-label="主選單">
      <RouterLink to="/">關於我</RouterLink>
      <RouterLink to="/skills">技能</RouterLink>
      <RouterLink to="/projects" :class="{ current: $route.name === 'project' }">作品集</RouterLink>
    </nav>
  </header>
</template>
