import { viteBundler } from '@vuepress/bundler-vite';
import { defaultTheme, getEditLinkPattern } from '@vuepress/theme-default';
import { defineUserConfig } from 'vuepress';

import { spLinkPlugin } from './markdown-splink.js';
import { sectionListPlugin } from './markdown-sectionlist.js';
import { devEditPlugin, devEditVitePlugin } from './plugin-dev-edit.js';
import { createSidebar, sidebarDiscoveryPlugin } from './sidebar.js';

const REPO_URL = 'https://github.com/1847905557/StarsectorNihilismGuidance';
const HOSTNAME = 'https://1847905557.github.io';
const BASE = '/StarsectorNihilismGuidance/';
const SITE_URL = `${HOSTNAME}${BASE}`;

export default defineUserConfig({
  bundler: viteBundler({
    viteOptions: {
      plugins: [devEditVitePlugin()],
    },
  }),
  plugins: [sidebarDiscoveryPlugin(), devEditPlugin()],

  lang: 'zh-CN',
  title: 'Starsector Nihilism Guidance',
  description: '虚无主义教程 - Starsector Nihilism Guidance',
  base: BASE,
  extendsMarkdown: (md, app) => {
    md.use(spLinkPlugin, { base: app.options.base });
    md.use(sectionListPlugin, { base: app.options.base, docsDir: app.dir.source() });
  },
  theme: defaultTheme({
    hostname: HOSTNAME,
    themePlugins: {
      seo: {
        canonical: ({ path }) => new URL(path.slice(1), SITE_URL).href,
      },
    },
    socialLinks: [{ icon: 'github', link: REPO_URL, ariaLabel: 'GitHub 项目' }],
    navMenuLabel: '主导航',
    pagerLabel: '页面导航',
    navbar: [{ text: '首页', link: '/' }],
    sidebar: createSidebar(),
    langMenuLabel: '选择语言',
    editLink: {
      pattern: getEditLinkPattern({ repo: REPO_URL, dir: 'docs' }),
      text: '在 GitHub 上编辑此页',
    },
    lastUpdated: { text: '上次更新' },
    contributorsText: '贡献者',
    tip: '提示',
    warning: '注意',
    notFound: { quote: '页面不存在', linkText: '返回首页' },
    darkModeSwitchLabel: '切换颜色模式',
    sidebarMenuLabel: '切换侧边栏',
    docFooter: { prev: '上一页', next: '下一页' },
  }),
});
