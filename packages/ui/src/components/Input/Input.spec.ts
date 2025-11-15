import { render, fireEvent } from '@testing-library/vue';
import { describe, it, expect } from 'vitest';
import Input from './Input.vue';

describe('Input', () => {
  it('emits update on input', async () => {
    const { getByRole, emitted } = render(Input, {
      props: { label: 'Email' }
    });

    await fireEvent.update(getByRole('textbox'), 'test@example.com');
    expect(emitted()['update:modelValue'][0]).toEqual(['test@example.com']);
  });

  it('toggles password visibility', async () => {
    const { getByRole, getByText } = render(Input, {
      props: { label: 'Пароль', type: 'password' }
    });

    const toggleBtn = getByText('Показать');
    await fireEvent.click(toggleBtn);
    expect((getByRole('textbox') as HTMLInputElement).type).toBe('text');
  });
});
