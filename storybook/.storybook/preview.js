/** @type { import('@storybook/html').Preview } */
const preview = {
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disable: true },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    // storybook-dark-mode: start light, expose a sun/moon button in the toolbar.
    darkMode: {
      current: 'light',
      stylePreview: true,
    },
  },
};

// Global toolbar control: flips the widget between its light and dark surfaces.
// Each story passes the global into variantFrame(...) which appends ?theme=dark
// to the iframe URL; the variant page reads it and sets its host bg dark.
export const globalTypes = {
  theme: {
    name: 'Widget theme',
    description: 'Light or dark widget surface',
    defaultValue: 'light',
    toolbar: {
      icon: 'mirror',
      items: [
        { value: 'light', title: 'Light', icon: 'sun' },
        { value: 'dark', title: 'Dark', icon: 'moon' },
      ],
      dynamicTitle: true,
    },
  },
};

export default preview;
