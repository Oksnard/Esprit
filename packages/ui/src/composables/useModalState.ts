import { ref, computed } from 'vue';

export const useModalState = (initiallyOpen = false) => {
  const isOpen = ref(initiallyOpen);

  const set = (value: boolean) => {
    isOpen.value = value;
  };

  const open = () => set(true);
  const close = () => set(false);
  const toggle = () => set(!isOpen.value);

  const status = computed(() => (isOpen.value ? 'open' : 'closed'));

  return {
    isOpen,
    status,
    open,
    close,
    toggle,
    set
  };
};

export type ModalState = ReturnType<typeof useModalState>;
