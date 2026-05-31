import { variantFrame } from './_variant.js';

export default {
  title: 'Placements/Middle',
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  name: 'Middle',
  render: (_args, { globals }) =>
    variantFrame('middle', { theme: globals?.theme }),
};
