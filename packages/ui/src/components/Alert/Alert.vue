<template>
  <div :class="wrapperClasses" role="alert" :aria-live="ariaLive">
    <slot name="icon">
      <component :is="icon" v-if="icon" class="h-5 w-5 shrink-0" aria-hidden="true" />
    </slot>
    <div class="flex-1">
      <slot>
        <span>{{ message }}</span>
      </slot>
    </div>
    <Button
      v-if="dismissible"
      variant="ghost"
      size="sm"
      type="button"
      class="ml-auto text-xs font-semibold text-inherit opacity-70 transition hover:opacity-100"
      @click="emit('close')"
    >
      {{ closeLabel }}
    </Button>
  </div>
</template>

<script setup lang="ts">
import { computed, defineSlots } from 'vue';
import Button from '../Button/Button.vue';
import type { FunctionalComponent } from 'vue';

type Variant = 'info' | 'success' | 'warning' | 'error';

const props = withDefaults(
  defineProps<{
    message?: string;
    variant?: Variant;
    dismissible?: boolean;
    closeLabel?: string;
    icon?: FunctionalComponent | null;
  }>(),
  {
    variant: 'info',
    message: '',
    dismissible: false,
    closeLabel: 'Закрыть',
    icon: null
  }
);

const emit = defineEmits<{ close: [] }>();
defineSlots<{
  default?: () => unknown;
  icon?: () => unknown;
}>();

const VARIANT_MAP: Record<Variant, string> = {
  info: 'border-slate-200 bg-slate-50 text-slate-700',
  success: 'border-green-200 bg-green-50 text-green-800',
  warning: 'border-yellow-200 bg-yellow-50 text-yellow-800',
  error: 'border-red-200 bg-red-50 text-red-700'
};

const wrapperClasses = computed(
  () => `flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm shadow-sm ${VARIANT_MAP[props.variant]}`
);

const ariaLive = computed(() => (props.variant === 'error' ? 'assertive' : 'polite'));
</script>
