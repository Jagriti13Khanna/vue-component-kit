import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

const components = [
  ['Button', 'button'],
  ['Input', 'input'],
  ['Select', 'select'],
  ['Checkbox', 'checkbox'],
  ['Modal', 'modal'],
  ['Tabs', 'tabs'],
  ['Accordion', 'accordion'],
  ['Tooltip', 'tooltip'],
  ['Toast', 'toast'],
]

export default defineConfig({
  title: 'Vue Component Kit',
  description: 'Accessible Vue 3 + TypeScript components with design tokens.',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Components', link: '/components/button' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting started', link: '/guide/getting-started' },
          { text: 'Design tokens', link: '/guide/tokens' },
          { text: 'Accessibility', link: '/guide/accessibility' },
        ],
      },
      { text: 'Components', items: components.map(([text, slug]) => ({ text, link: `/components/${slug}` })) },
    ],
    outline: [2, 3],
  },
  vite: {
    resolve: {
      alias: { 'vue-component-kit': fileURLToPath(new URL('../../src/index.ts', import.meta.url)) },
    },
  },
})
