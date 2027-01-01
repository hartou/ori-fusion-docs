import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const DOWNLOAD = 'https://github.com/hartou/ori-fusion-releases/releases';
const CONTACT = 'https://oristud.io/contact';

const config: Config = {
  title: 'Ori Fusion',
  tagline: 'Build websites by hand and with your AI agent, on the same live page.',
  favicon: 'ori-mark.svg',
  staticDirectories: ['images'],
  future: { v4: true },

  // Where the website is. Whoever puts it online sets these.
  url: process.env.SITE_URL ?? 'http://localhost:3000',
  baseUrl: process.env.BASE_URL ?? '/',

  organizationName: 'hartou',
  projectName: 'ori-fusion-docs',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/hartou/ori-fusion-docs/edit/main/',
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    navbar: {
      title: 'Ori Fusion',
      logo: { alt: '', src: 'ori-mark.svg' },
      items: [
        { type: 'docSidebar', sidebarId: 'docs', label: 'Documentation', position: 'left' },
        { href: DOWNLOAD, label: 'Download', position: 'right' },
      ],
    },
    footer: {
      links: [
        { label: "What's new", href: DOWNLOAD },
        { label: 'Contact', href: CONTACT },
        { label: 'Credits', to: '/credits' },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Ireti Technologies, Inc.`,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
