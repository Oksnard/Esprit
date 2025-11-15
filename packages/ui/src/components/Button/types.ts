import type { ButtonHTMLAttributes } from 'vue';

export const BUTTON_VARIANTS = ['primary', 'secondary', 'ghost'] as const;
export const BUTTON_SIZES = ['sm', 'md', 'lg'] as const;

export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];
export type ButtonSize = (typeof BUTTON_SIZES)[number];

export interface ButtonProps extends /* @vue-ignore */ ButtonHTMLAttributes {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  block?: boolean;
  loadingLabel?: string;
}

export type ButtonEmits = {
  click: [MouseEvent];
};
