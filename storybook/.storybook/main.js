/** @type { import('@storybook/html-vite').StorybookConfig } */
const config = {
  framework: {
    name: '@storybook/html-vite',
    options: {},
  },
  stories: [
    '../stories/**/*.mdx',
    '../stories/**/*.stories.@(js|mjs|ts)',
  ],
  addons: ['@storybook/addon-essentials', 'storybook-dark-mode'],
  // Serve the 14 self-contained variant folders at /variants/* so each
  // story can iframe its variant by URL.
  staticDirs: [{ from: '../../variants', to: '/variants' }],
  docs: { autodocs: false },
};

export default config;
