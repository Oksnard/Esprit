import { ref } from 'vue';
import type { Meta, StoryObj } from '@storybook/vue3';
import Modal from './Modal.vue';
import Button from '../Button/Button.vue';

type Story = StoryObj<typeof Modal>;

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  render: (args: Story['args'] = {}) => ({
    components: { Modal, Button },
    setup() {
      const open = ref(true);
      return { args, open };
    },
    template: `
      <div>
        <Button @click="open = true">Launch modal</Button>
        <Modal v-bind="args" v-model="open">
          <p class="text-slate-600">Use this modal to capture user confirmation.</p>
        </Modal>
      </div>
    `
  })
};

export default meta;

export const Default: Story = {
  args: {
    title: 'Approve request'
  }
};
