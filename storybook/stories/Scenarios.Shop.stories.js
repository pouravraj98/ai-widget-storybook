import { variantFrame } from './_variant.js';

export default {
  title: 'Scenarios/Shop',
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  name: 'Shop',
  render: (_args, { globals }) =>
    variantFrame('shop', { theme: globals?.theme }),
};
