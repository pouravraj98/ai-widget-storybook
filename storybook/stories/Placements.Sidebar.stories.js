import { variantFrame } from './_variant.js';

export default {
  title: 'Placements/Sidebar',
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  name: 'Sidebar',
  render: (_args, { globals }) =>
    variantFrame('sidebar', { theme: globals?.theme }),
};
