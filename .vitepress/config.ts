import { defineConfig } from 'vitepress'

const enSidebar = {
  '/en/getting-started/': [
    {
      text: 'Getting Started',
      items: [
        { text: 'Introduction', link: '/en/getting-started/' },
        { text: 'Installation', link: '/en/getting-started/installation' },
        { text: 'Docker Setup', link: '/en/getting-started/docker' },
        { text: 'Quick Start', link: '/en/getting-started/quick-start' },
      ],
    },
  ],
  '/en/packages/': [
    {
      text: 'Packages',
      items: [
        { text: 'meraki-core', link: '/en/packages/core' },
        { text: 'meraki-activity', link: '/en/packages/activity' },
        { text: 'meraki-data-safety', link: '/en/packages/data-safety' },
        { text: 'meraki-cli', link: '/en/packages/cli' },
      ],
    },
  ],
  '/en/api-reference/': [
    {
      text: 'API Reference',
      items: [
        { text: 'Activity Facade', link: '/en/api-reference/activity-facade' },
        { text: 'Helpers', link: '/en/api-reference/helpers' },
      ],
    },
  ],
}

const viSidebar = {
  '/vi/getting-started/': [
    {
      text: 'Bắt đầu',
      items: [
        { text: 'Giới thiệu', link: '/vi/getting-started/' },
        { text: 'Cài đặt', link: '/vi/getting-started/installation' },
        { text: 'Cài đặt Docker', link: '/vi/getting-started/docker' },
        { text: 'Quick Start', link: '/vi/getting-started/quick-start' },
      ],
    },
  ],
  '/vi/packages/': [
    {
      text: 'Packages',
      items: [
        { text: 'meraki-core', link: '/vi/packages/core' },
        { text: 'meraki-activity', link: '/vi/packages/activity' },
        { text: 'meraki-data-safety', link: '/vi/packages/data-safety' },
        { text: 'meraki-cli', link: '/vi/packages/cli' },
      ],
    },
  ],
  '/vi/api-reference/': [
    {
      text: 'Tham chiếu API',
      items: [
        { text: 'Activity Facade', link: '/vi/api-reference/activity-facade' },
        { text: 'Helpers', link: '/vi/api-reference/helpers' },
      ],
    },
  ],
}

export default defineConfig({
  title: 'Meraki',
  description: 'Laravel Package Ecosystem',

  locales: {
    en: {
      label: 'English',
      lang: 'en-US',
      themeConfig: {
        nav: [
          { text: 'Getting Started', link: '/en/getting-started/' },
          { text: 'Packages', link: '/en/packages/core' },
          { text: 'API Reference', link: '/en/api-reference/activity-facade' },
          { text: 'GitHub', link: 'https://github.com/merakilabs' },
        ],
        sidebar: enSidebar,
      },
    },
    vi: {
      label: 'Tiếng Việt',
      lang: 'vi-VN',
      themeConfig: {
        nav: [
          { text: 'Bắt đầu', link: '/vi/getting-started/' },
          { text: 'Packages', link: '/vi/packages/core' },
          { text: 'Tham chiếu API', link: '/vi/api-reference/activity-facade' },
          { text: 'GitHub', link: 'https://github.com/merakilabs' },
        ],
        sidebar: viSidebar,
      },
    },
  },

  themeConfig: {
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/merakilabs' },
    ],
  },
})
