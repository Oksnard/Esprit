import type { Preview } from '@storybook/vue3';
import '../src/tailwind.css';

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    layout: 'centered'
  }
};

export default preview;
