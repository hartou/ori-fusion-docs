import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const group = (label: string, items: string[]) => ({
  type: 'category' as const,
  label,
  collapsed: false,
  items: items.map((name) => `guides/${name}`),
});

const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    'install',
    'connect-an-agent',
    group('Work on your page', ['first-page', 'comment-and-draw', 'preview', 'save-and-versions', 'shortcuts']),
    group('Add to your page', ['pictures', 'menu-columns-tabs', 'forms', 'video', 'maps', '3d-model', 'code']),
    group('Use your data', ['tables', 'cards', 'charts']),
    group('Put it online', ['page-settings', 'publish', 'export']),
    'faq',
    'credits',
  ],
};

export default sidebars;
