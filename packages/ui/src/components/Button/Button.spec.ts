import { render, fireEvent } from '@testing-library/vue';
import { describe, it, expect, vi } from 'vitest';
import Button from './Button.vue';

describe('Button', () => {
  it('emits click when enabled', async () => {
    const onClick = vi.fn();
    const { getByRole, emitted } = render(Button, {
      attrs: { onClick }
    });

    await fireEvent.click(getByRole('button'));

    expect(onClick).toHaveBeenCalled();
    expect(emitted().click).toBeTruthy();
  });

  it('blocks click when loading', async () => {
    const onClick = vi.fn();
    const { getByRole } = render(Button, {
      props: { isLoading: true }
    });

    await fireEvent.click(getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders ghost variant as text button', () => {
    const { getByRole } = render(Button, {
      props: { variant: 'ghost', size: 'sm' },
      slots: { default: 'Подробнее' }
    });

    expect(getByRole('button').className).toContain('bg-transparent');
  });
});
