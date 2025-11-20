<template>
  <label class="flex flex-col gap-1 text-sm font-medium text-slate-700">
    <span v-if="label" class="text-xs uppercase tracking-wide text-slate-500">{{ label }}</span>
    <div :class="wrapperClasses">
      <input
        v-model="model"
        :type="resolvedType"
        class="w-full text-slate-900 placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        :placeholder="placeholder"
        :name="name"
        :disabled="disabled"
        :required="required"
        v-bind="forwardedAttrs"
        @blur="emit('blur', $event)"
        @focus="emit('focus', $event)"
      />
      <Button
        v-if="type === 'password'"
        variant="ghost"
        size="sm"
        type="button"
        class="text-brand-500"
        @click="togglePassword"
      >
        {{ showPassword ? props.hidePasswordLabel : props.showPasswordLabel }}
      </Button>
    </div>
    <p v-if="hint && !error" class="text-xs text-slate-500">{{ hint }}</p>
    <p v-if="error" class="text-xs text-red-500">{{ error }}</p>
  </label>
</template>

<script setup lang="ts">
import { computed, ref, useAttrs } from 'vue';
import Button from '../Button/Button.vue';
import type { InputProps, InputFieldProps, InputEmits } from './types';

const props = withDefaults(defineProps<InputFieldProps>(), {
  type: 'text',
  showPasswordLabel: 'Show',
  hidePasswordLabel: 'Hide'
});

const model = defineModel<InputProps['modelValue']>({ default: '' });
const emit = defineEmits<InputEmits>();
const attrs = useAttrs();

const showPassword = ref(false);
const wrapperClasses =
  'flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-200';

const togglePassword = () => {
  showPassword.value = !showPassword.value;
};

const resolvedType = computed(() => (props.type === 'password' && showPassword.value ? 'text' : props.type));
const forwardedAttrs = computed(() => {
  const clone = { ...attrs };
  delete clone.class;
  return clone;
});
</script>
