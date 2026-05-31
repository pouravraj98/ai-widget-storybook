import { variantFrame } from './_variant.js';

export default {
  title: 'Features/No Voice',
  parameters: { layout: 'fullscreen' },
};

export const Default = {
  name: 'No Voice',
  render: (_args, { globals }) =>
    variantFrame('no-voice', { theme: globals?.theme }),
};
