import { variantFrame } from './_variant.js';

export default {
  title: 'Materials/Glass',
  parameters: { layout: 'fullscreen' },
};

// Canonical Glass example = the bottom-center pill (middle variant).
export const Default = {
  name: 'Glass',
  render: (_args, { globals }) =>
    variantFrame('middle', { theme: globals?.theme }),
};
