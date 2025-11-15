<template>
  <button
    type="button"
    :class="classes"
    :disabled="disabledState"
    :aria-busy="isBusy"
    v-bind="forwardedAttrs"
    @click="onClick"
  >
    <slot name="prefix" />
    <span
      v-if="isLoading"
      class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-transparent"
      aria-hidden="true"
    />
    <span v-if="isLoading && loadingLabel" class="sr-only">{{ loadingLabel }}</span>
    <slot />
    <slot name="suffix" />
  </button>
</template>

<script setup lang="ts">
import { computed, useAttrs, defineSlots } from 'vue';
import type { ButtonProps, ButtonEmits } from './types';
import { BUTTON_SIZES, BUTTON_VARIANTS, type ButtonVariant, type ButtonSize } from './types';

const BASE_CLASSES =
  'inline-flex items-center justify-center rounded-lg font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60';
const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600 focus-visible:outline-brand-500',
  secondary: 'bg-gray-900 text-white hover:bg-gray-800 focus-visible:outline-gray-900',
  ghost:
    'bg-transparent text-brand-500 hover:text-brand-600 focus-visible:outline-brand-500 focus-visible:outline-offset-0'
};
const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-3 text-base'
};
const GHOST_SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'px-0 py-0 text-xs',
  md: 'px-0 py-0 text-sm',
  lg: 'px-0 py-0 text-base'
};

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'md',
  isLoading: false,
  block: false,
  loadingLabel: ''
});

defineSlots<{
  default?: () => unknown;
  prefix?: () => unknown;
  suffix?: () => unknown;
}>();

const emit = defineEmits<ButtonEmits>();
const attrs = useAttrs();

if (!BUTTON_VARIANTS.includes(props.variant)) {
  console.warn(`[Button] Unsupported variant: ${props.variant}`);
}

if (!BUTTON_SIZES.includes(props.size)) {
  console.warn(`[Button] Unsupported size: ${props.size}`);
}

const disabledState = computed(() => Boolean(props.disabled || props.isLoading));
const isBusy = computed(() => (props.isLoading ? 'true' : undefined));
const externalClass = computed(() => attrs.class);
const isGhost = computed(() => props.variant === 'ghost');
const classes = computed(() => [
  BASE_CLASSES,
  isGhost.value ? 'rounded-none focus-visible:outline-offset-0' : '',
  VARIANT_STYLES[props.variant],
  (isGhost.value ? GHOST_SIZE_STYLES : SIZE_STYLES)[props.size],
  props.block ? 'w-full' : 'w-auto',
  externalClass.value
]);

const forwardedAttrs = computed(() => {
  const clone = { ...attrs };
  delete clone.class;
  return clone;
});

const loadingLabel = computed(
  () => props.loadingLabel || (props.isLoading ? 'Loading…' : '')
);

const onClick = (event: MouseEvent) => {
  if (disabledState.value) {
    event.preventDefault();
    return;
  }
  emit('click', event);
};
</script>
