import { HTMLAttributes, ReactNode } from 'react';

import {
  INFO_FIELD_LAYOUTS,
  INFO_FIELD_SIZES,
} from '@/components/Info/InfoField/constants';
import { ColorVariants, TypographyVariants } from '@/variants';

export type InfoFieldLayout =
  (typeof INFO_FIELD_LAYOUTS)[keyof typeof INFO_FIELD_LAYOUTS];

export type InfoFieldSize =
  (typeof INFO_FIELD_SIZES)[keyof typeof INFO_FIELD_SIZES];

export interface InfoFieldLayoutStyles {
  CONTAINER: string;
  VALUE: string;
}

export interface InfoFieldSizeStyles {
  CONTAINER: string;
  LABEL_VARIANT: TypographyVariants;
  VALUE_VARIANT: TypographyVariants;
}

export interface InfoFieldColors {
  LABEL: ColorVariants;
  VALUE: ColorVariants;
}

export interface InfoFieldProps
  extends Pick<HTMLAttributes<HTMLDivElement>, 'className'> {
  label: string;
  value: ReactNode;
  layout?: InfoFieldLayout;
  size?: InfoFieldSize;
  labelWidth?: number;
}
