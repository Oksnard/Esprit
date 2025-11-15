import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Esprit UI',
  description: 'Composable UI kit for Esprit apps',
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/' },
      { text: 'Button', link: '/components/button' },
      { text: 'Modal', link: '/components/modal' }
    ],
    sidebar: [
      {
        text: 'Components',
        items: [
          { text: 'Button', link: '/components/button' },
          { text: 'Modal', link: '/components/modal' }
        ]
      }
    ]
  }
});
