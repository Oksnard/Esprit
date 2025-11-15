<template>
  <Teleport to="body">
    <Transition name="modal-fade" appear>
      <div
        v-if="model"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur"
        role="dialog"
        :aria-label="title"
        aria-modal="true"
        @click.self="close"
      >
        <div class="w-full max-w-lg rounded-2xl bg-white shadow-2xl" role="document">
          <header class="border-b border-slate-100 px-6 py-4">
            <slot name="header">
              <p class="text-lg font-semibold text-slate-900">{{ title }}</p>
            </slot>
          </header>
          <section class="px-6 py-4 text-slate-700">
            <slot />
          </section>
          <footer class="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
            <slot name="footer">
              <Button variant="secondary" @click="close">{{ cancelLabel }}</Button>
              <Button :is-loading="isSubmitting" :loading-label="confirmLabel" @click="confirm">
                {{ confirmLabel }}
              </Button>
            </slot>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue';
import Button from '../Button/Button.vue';

type Emits = {
  close: [];
  confirm: [];
};

interface ModalProps {
  title?: string;
  cancelLabel?: string;
  confirmLabel?: string;
  isSubmitting?: boolean;
  lockScroll?: boolean;
}

const props = withDefaults(defineProps<ModalProps>(), {
  title: 'Confirmation',
  cancelLabel: 'Cancel',
  confirmLabel: 'Confirm',
  isSubmitting: false,
  lockScroll: true
});

const model = defineModel<boolean>({ default: false });
const emit = defineEmits<Emits>();

const close = () => {
  model.value = false;
  emit('close');
};

const confirm = () => emit('confirm');

const toggleBodyScroll = (locked: boolean) => {
  if (!props.lockScroll) return;
  document.body.style.overflow = locked ? 'hidden' : '';
};

watch(
  model,
  (value) => toggleBodyScroll(Boolean(value)),
  { immediate: true }
);

onBeforeUnmount(() => toggleBodyScroll(false));
</script>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
