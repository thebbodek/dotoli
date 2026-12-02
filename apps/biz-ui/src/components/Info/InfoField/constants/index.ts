import {
  InfoFieldColors,
  InfoFieldLayout,
  InfoFieldLayoutStyles,
  InfoFieldSize,
  InfoFieldSizeStyles,
} from '@/components/Info/InfoField/types';
import { COLOR_VARIANTS, TYPOGRAPHY_VARIANTS } from '@/variants';

export const INFO_FIELD_LAYOUTS = {
  HORIZONTAL: 'horizontal',
  VERTICAL: 'vertical',
} as const;

export const INFO_FIELD_SIZES = {
  MD: 'md',
  SM: 'sm',
} as const;

export const INFO_FIELD_BASE_STYLE = 'w-full';

export const INFO_FIELD_LAYOUT_STYLES: Record<
  InfoFieldLayout,
  InfoFieldLayoutStyles
> = {
  [INFO_FIELD_LAYOUTS.HORIZONTAL]: {
    CONTAINER: 'flex-h-stack items-start justify-between gap-[16px]',
    VALUE: 'text-right',
  },
  [INFO_FIELD_LAYOUTS.VERTICAL]: {
    CONTAINER: 'flex-v-stack items-start gap-[2px]',
    VALUE: '',
  },
};

export const INFO_FIELD_SIZE_STYLES: Record<
  InfoFieldLayout,
  Record<InfoFieldSize, InfoFieldSizeStyles>
> = {
  [INFO_FIELD_LAYOUTS.HORIZONTAL]: {
    [INFO_FIELD_SIZES.MD]: {
      CONTAINER: 'py-[2px]',
      LABEL_VARIANT: TYPOGRAPHY_VARIANTS.BODY,
      VALUE_VARIANT: TYPOGRAPHY_VARIANTS.BODY_SEMIBOLD,
    },
    [INFO_FIELD_SIZES.SM]: {
      CONTAINER: '',
      LABEL_VARIANT: TYPOGRAPHY_VARIANTS.LABEL,
      VALUE_VARIANT: TYPOGRAPHY_VARIANTS.LABEL_SEMIBOLD,
    },
  },
  [INFO_FIELD_LAYOUTS.VERTICAL]: {
    [INFO_FIELD_SIZES.MD]: {
      CONTAINER: '',
      LABEL_VARIANT: TYPOGRAPHY_VARIANTS.BODY,
      VALUE_VARIANT: TYPOGRAPHY_VARIANTS.HEADING_4,
    },
    [INFO_FIELD_SIZES.SM]: {
      CONTAINER: '',
      LABEL_VARIANT: TYPOGRAPHY_VARIANTS.LABEL,
      VALUE_VARIANT: TYPOGRAPHY_VARIANTS.BODY_SEMIBOLD,
    },
  },
};

export const INFO_FIELD_LABEL_STYLE = 'flex-h-stack shrink-0';

export const INFO_FIELD_VALUE_STYLE = 'min-w-0 break-all';

export const INFO_FIELD_COLORS: InfoFieldColors = {
  LABEL: COLOR_VARIANTS.GRAY_600,
  VALUE: COLOR_VARIANTS.GRAY_700,
};
