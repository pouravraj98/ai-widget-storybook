import { variantFrame } from './_variant.js';

export default {
  title: 'Placements/Right',
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  name: 'Right',
  render: (_args, { globals }) =>
    variantFrame('right', { theme: globals?.theme }),
};
