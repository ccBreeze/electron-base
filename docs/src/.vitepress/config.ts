import { defineConfig } from 'vitepress'

const base = process.env.VITEPRESS_BASE ?? '/'

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: 'electron-base',
  description: 'Electron 桌面应用开发笔记',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}electron.svg` }]],
  markdown: {
    theme: 'one-dark-pro',
  },
  themeConfig: {
    sidebar: [
      {
        text: 'Electron',
        items: [
          { text: '全量 / 热更新方案', link: '/interview/electron/electron-hot-update' },
          { text: '自启权限处理', link: '/interview/electron/electron-auto-start-permission' },
          { text: '面试 QA', link: '/interview/electron/electron-interview-qa' },
        ],
      },
    ],
    outline: { level: [2, 3], label: '目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/ccBreeze/electron-base' }],
  },
})
