import type { Meta, StoryObj } from '@storybook/vue3';
import Alert from './Alert.vue';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  args: {
    message: 'Это системное уведомление',
    variant: 'info'
  }
};

export default meta;

type Story = StoryObj<typeof Alert>;

export const Info: Story = {};

export const Error: Story = {
  args: {
    variant: 'error',
    dismissible: true
  }
};

export const SuccessWithIcon: Story = {
  args: {
    variant: 'success'
  },
  render: (args) => ({
    components: { Alert },
    setup: () => ({ args }),
    template: `
      <Alert v-bind="args">
        <template #icon>
          <span aria-hidden="true">✅</span>
        </template>
        <span>Данные успешно сохранены</span>
      </Alert>
    `
  })
};
