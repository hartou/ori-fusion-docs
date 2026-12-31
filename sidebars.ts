import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: ['intro', 'install', 'connect-an-agent', { type: 'category', label: 'Guides', collapsed: false, items: ['guides/publish', 'guides/3d-model'] }],
};

export default sidebars;
