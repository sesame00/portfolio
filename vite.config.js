import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // base: '/<portfolio>/' 的 portfolio 請換成 repo 名稱；帳號.github.io 使用 '/'。
  base: '/portfolio/',
})
