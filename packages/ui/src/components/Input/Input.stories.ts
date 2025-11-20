import type { Meta, StoryObj } from '@storybook/vue3';
import Input from './Input.vue';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  args: {
    label: 'Email',
    placeholder: 'agent@esprit.io'
  }
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithError: Story = {
  args: {
    label: 'Пароль',
    type: 'password',
    error: 'Неверный пароль',
    showPasswordLabel: 'Показать',
    hidePasswordLabel: 'Скрыть'
  }
};
