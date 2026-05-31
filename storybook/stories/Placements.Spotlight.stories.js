import { variantFrame } from './_variant.js';

export default {
  title: 'Placements/Spotlight',
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  name: 'Spotlight',
  render: (_args, { globals }) =>
    variantFrame('spotlight', { theme: globals?.theme }),
};
