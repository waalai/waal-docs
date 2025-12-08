// @ts-check

/**
 * Waal.ai Documentation Sidebar
 * 
 * Professional structure matching major SaaS platforms
 * 
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Product Guide',
      collapsed: false,
      items: [
        'product-guide/discovery-workflow',
        'product-guide/discovery-hub',
        'product-guide/discovery-interviews',
        'product-guide/discovery-interview-transcripts',
        'product-guide/insights-from-interview',
        'product-guide/detail-analysis',
        'product-guide/share-insights',
        'product-guide/export-workspace',
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      collapsed: true,
      items: [
        'reference/glossary',
        'reference/faq',
        'reference/data-collection-privacy',
      ],
    },
    {
      type: 'category',
      label: 'Support',
      collapsed: true,
      items: [
        'support/troubleshooting',
        'support/contact-support',
      ],
    },
  ],
};

export default sidebars;
