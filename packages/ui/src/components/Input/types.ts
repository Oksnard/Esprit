export type InputModelValue = string | number;

export interface InputProps {
  modelValue?: InputModelValue;
  label?: string;
  type?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  showPasswordLabel?: string;
  hidePasswordLabel?: string;
}

export type InputFieldProps = Omit<InputProps, 'modelValue'>;

export type InputEmits = {
  blur: [FocusEvent];
  focus: [FocusEvent];
};
