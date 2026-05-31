import { variantFrame } from './_variant.js';

export default {
  title: 'Placements/Solid Icon',
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  name: 'Solid Icon',
  render: (_args, { globals }) =>
    variantFrame('solid-icon', { theme: globals?.theme }),
};
