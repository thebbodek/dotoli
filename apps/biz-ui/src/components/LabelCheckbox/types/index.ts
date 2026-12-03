import { CheckboxProps } from '@/components/Checkbox';

export interface LabelCheckboxProps
  extends Omit<CheckboxProps, 'aria-label' | 'aria-labelledby'> {
  label: string;
}
