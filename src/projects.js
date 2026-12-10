export const projects = [
  {
    id: 'urban-stroll-journal', name: '城市漫步地圖誌', english: 'Urban Stroll Journal',
    summary: '記錄步行路線、街角咖啡店與日常觀察的輕量網頁應用。',
    description: '以雜誌式卡片呈現不同城區的散步提案，支援依主題篩選路線與查看單一路線的停留亮點、步行時間與筆記，練習多頁面切換與動態參數渲染。',
    tags: ['Vue 3', 'Vue Router', 'RWD', 'CSS Grid'],
    github: 'https://github.com/sammy-yang/urban-stroll-journal',
    demo: 'https://sammy-yang.github.io/urban-stroll-journal/',
  },
  {
    id: 'quiet-shelf', name: '選書與閱讀摘錄架', english: 'Quiet Shelf',
    summary: '整理書單狀態、閱讀進度與章節金句的個人書房介面。',
    description: '將閱讀清單拆分為「閱讀中」、「待讀」與「已讀」分類，點擊卡片可進入書籍詳情頁檢視心得筆記與標籤，並實作收藏計數互動。',
    tags: ['Vue 3', 'Component Props/Emits', 'Flexbox', 'UI Design'],
    github: 'https://github.com/sammy-yang/quiet-shelf',
    demo: 'https://sammy-yang.github.io/quiet-shelf/',
  },
  {
    id: 'voyage-pack', name: '旅途打包清單小幫手', english: 'Voyage Pack',
    summary: '針對短途旅行與長程移動整理的互動式行李檢核工具。',
    description: '依旅程天數與天氣情境列出必備物品與證件提醒，透過元件事件回傳更新勾選與收藏狀態，介面採清爽俐落的清單排版。',
    tags: ['Vue 3', 'JavaScript', 'State & Emits', 'Responsive UI'],
    github: 'https://github.com/sammy-yang/voyage-pack',
    demo: 'https://sammy-yang.github.io/voyage-pack/',
  },
]
