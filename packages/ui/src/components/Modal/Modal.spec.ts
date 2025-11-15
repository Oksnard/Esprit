import { render, fireEvent } from '@testing-library/vue';
import { describe, it, expect } from 'vitest';
import Modal from './Modal.vue';

describe('Modal', () => {
  it('closes when overlay clicked', async () => {
    const { emitted, getByRole } = render(Modal, {
      props: {
        modelValue: true
      }
    });

    await fireEvent.click(getByRole('dialog'));
    expect(emitted()['update:modelValue'][0]).toEqual([false]);
  });
});
