import { variantFrame } from './_variant.js';

export default {
  title: 'Materials/Solid',
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  name: 'Solid',
  render: (_args, { globals }) =>
    variantFrame('solid', { theme: globals?.theme }),
};
