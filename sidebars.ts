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
    group('Work on your page', ['comment-and-draw', 'save-and-versions']),
    group('Add to your page', ['3d-model']),
    group('Put it online', ['publish']),
  ],
};

export default sidebars;
