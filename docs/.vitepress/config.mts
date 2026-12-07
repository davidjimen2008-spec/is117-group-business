import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Campus Tutor Connect',
  description: 'IS117-005 Group Business research and decision history',
  base: '/is117-group-business/',
  cleanUrls: true,
  themeConfig: {
    nav: [{ text: 'Home', link: '/' }, { text: 'Research', link: '/research/' }, { text: 'Plan', link: '/plan/' }, { text: 'Build A/B', link: '/build/' }, { text: 'Improve', link: '/improve/' }, { text: 'Team & Contributions', link: '/review/' }],
    sidebar: [
      { text: 'Project', items: [{ text: 'Overview', link: '/' }, { text: 'Research', link: '/research/' }, { text: 'Decisions & Checks', link: '/research/decisions' }, { text: 'Review 2 — Plan', link: '/plan/' }, { text: 'Build A/B', link: '/build/' }, { text: 'Build A', link: '/build/a' }, { text: 'Build B', link: '/build/b' }, { text: 'Review 4 — Improve', link: '/improve/' }, { text: 'Team & Contributions', link: '/review/' }] }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/davidjimen2008-spec/is117-group-business' }]
  }
})
