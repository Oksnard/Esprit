import { render, fireEvent } from '@testing-library/vue';
import { describe, it, expect } from 'vitest';
import Alert from './Alert.vue';

describe('Alert', () => {
  it('renders message', () => {
    const { getByText } = render(Alert, { props: { message: 'Hello', variant: 'info' } });
    expect(getByText('Hello')).toBeTruthy();
  });

  it('emits close when dismissible', async () => {
    const { getByText, emitted } = render(Alert, {
      props: { message: 'Closable', dismissible: true }
    });

    await fireEvent.click(getByText('Закрыть'));
    expect(emitted().close).toBeTruthy();
  });
});
