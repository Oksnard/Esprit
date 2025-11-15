import { describe, it, expect } from 'vitest';
import { useModalState } from './useModalState';

describe('useModalState', () => {
  it('initializes closed by default', () => {
    const modal = useModalState();
    expect(modal.isOpen.value).toBe(false);
    expect(modal.status.value).toBe('closed');
  });

  it('respects initial state and toggles', () => {
    const modal = useModalState(true);
    expect(modal.status.value).toBe('open');
    modal.close();
    expect(modal.isOpen.value).toBe(false);
    modal.toggle();
    expect(modal.isOpen.value).toBe(true);
    modal.set(false);
    expect(modal.status.value).toBe('closed');
  });
});
