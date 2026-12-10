<script>
const visitKey = 'sammy-portfolio:home-intro-seen'
let seenInMemory = false

function isFirstVisit() {
  if (seenInMemory) return false
  seenInMemory = true
  try {
    if (sessionStorage.getItem(visitKey)) return false
    sessionStorage.setItem(visitKey, '1')
  } catch { /* 分頁儲存不可用時，仍可記住站內導覽。 */ }
  return true
}
</script>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import portrait from '../assets/avatar-cutout.png'
import linen from '../assets/opening-linen.jpg'

const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
const visible = ref(isFirstVisit() && !motion.matches)
const opening = ref(false)
let deadline

function finish() {
  clearTimeout(deadline)
  visible.value = false
}
function onMotionChange(event) {
  if (event.matches) finish()
}
onMounted(async () => {
  if (!visible.value) return
  motion.addEventListener('change', onMotionChange)
  // 慢速連線時先顯示首頁，避免讓訪客等在布幕後方。
  deadline = setTimeout(finish, 1000)
  try {
    await Promise.all([portrait, linen].map(url => {
      const image = new Image()
      image.src = url
      return image.decode()
    }))
    if (!visible.value) return
    clearTimeout(deadline)
    opening.value = true
  } catch {
    finish()
  }
})
onBeforeUnmount(() => {
  finish()
  motion.removeEventListener('change', onMotionChange)
})
</script>

<template>
  <div v-if="visible" class="curtain" :class="{ opening }" aria-hidden="true">
    <div class="cloth left"></div>
    <div class="cloth right" @animationend.self="finish"></div>
  </div>
</template>

<style scoped>
.curtain { position: fixed; inset: 0; z-index: 5; overflow: hidden; pointer-events: none; }
.cloth {
  position: absolute;
  inset: -2%;
  background: #201e1d url('../assets/opening-linen.jpg') center / 100% 100% no-repeat;
  will-change: transform;
}
/* 兩片共用同一幅布紋，沿著不對稱的斜摺交疊。 */
.left {
  z-index: 1;
  --exit-x: -58.2%;
  clip-path: polygon(0 0,60% 0,58% 13%,56.5% 26%,56% 40%,54.8% 50%,55.1% 57%,53.5% 69%,52.6% 77%,50% 90%,49% 100%,0 100%);
}
.right {
  --exit-x: 51.2%;
  clip-path: polygon(58% 0,100% 0,100% 100%,47% 100%,48% 90%,50.6% 77%,51.5% 69%,53.1% 57%,52.8% 50%,54% 40%,54.5% 26%,56% 13%);
}
.opening .left { animation: pull 2800ms linear both; }
.opening .right { animation: pull 2820ms 180ms linear both; }
/* 前後各 12% 行程時間漸變速度，銜接中段等速滑行。 */
@keyframes pull {
  from {
    transform: translateX(0);
    animation-timing-function: cubic-bezier(.3333, 0, .6667, .3333);
  }
  12% { transform: translateX(calc(var(--exit-x) * .068182)); }
  88% {
    transform: translateX(calc(var(--exit-x) * .931818));
    animation-timing-function: cubic-bezier(.3333, .6667, .6667, 1);
  }
  to { transform: translateX(var(--exit-x)); }
}
@media (prefers-reduced-motion: reduce) {
  .curtain { display: none; }
}
</style>
