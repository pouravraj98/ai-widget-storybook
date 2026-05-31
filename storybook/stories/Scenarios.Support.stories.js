import { variantFrame } from './_variant.js';

export default {
  title: 'Scenarios/Support',
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  name: 'Support',
  render: (_args, { globals }) =>
    variantFrame('support', { theme: globals?.theme }),
};
