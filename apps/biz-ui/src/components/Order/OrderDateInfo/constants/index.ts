import {
  OrderDateInfoDayType,
  OrderDateInfoSize,
  OrderDateInfoTheme,
} from '@/components/Order/OrderDateInfo/types';
import {
  COLOR_VARIANTS,
  ColorVariants,
  TYPOGRAPHY_VARIANTS,
  TypographyVariants,
} from '@/variants';

export const ORDER_HOLIDAY_LABEL = '휴일';

export const ORDER_HOLIDAY_SUFFIX = `· ${ORDER_HOLIDAY_LABEL}`;

export const ORDER_PUBLIC_HOLIDAY_LABEL = '공휴일';

export const ORDER_PUBLIC_HOLIDAY_SUFFIX = `· ${ORDER_PUBLIC_HOLIDAY_LABEL}`;

export const ORDER_ONE_TIME_CHANGE_NOTE = '· 이번만 변경';

export const ORDER_DATE_INFO_THEMES = {
  DEFAULT: 'default',
  MUTED: 'muted',
  RED: 'red',
} as const;

export const ORDER_DATE_INFO_SIZES = {
  MD: 'md',
  LG: 'lg',
} as const;

export const ORDER_DATE_INFO_DAY_TYPES = {
  WEEKDAY: 'weekday',
  WEEKEND: 'weekend',
  PUBLIC_HOLIDAY: 'publicHoliday',
} as const;

export const ORDER_DATE_INFO_BASE_STYLE = 'flex-v-stack items-start';

export const ORDER_DATE_INFO_TITLE_STYLE =
  'flex-h-stack items-baseline gap-[4px]';

export const ORDER_DATE_INFO_TITLE_WITH_DESCRIPTION_STYLE = '-mb-0.5';

export const ORDER_DATE_INFO_DESCRIPTION_COLOR = COLOR_VARIANTS.GRAY_400;

export const ORDER_DATE_INFO_TITLE_COLORS: Record<
  OrderDateInfoTheme,
  ColorVariants
> = {
  [ORDER_DATE_INFO_THEMES.DEFAULT]: COLOR_VARIANTS.GRAY_700,
  [ORDER_DATE_INFO_THEMES.MUTED]: COLOR_VARIANTS.GRAY_400,
  [ORDER_DATE_INFO_THEMES.RED]: COLOR_VARIANTS.RED_600,
};

export const ORDER_DATE_INFO_NOTE_COLORS: Record<
  OrderDateInfoTheme,
  ColorVariants
> = {
  [ORDER_DATE_INFO_THEMES.DEFAULT]: COLOR_VARIANTS.YELLOW_700,
  [ORDER_DATE_INFO_THEMES.MUTED]: COLOR_VARIANTS.YELLOW_600,
  [ORDER_DATE_INFO_THEMES.RED]: COLOR_VARIANTS.YELLOW_700,
};

export const ORDER_DATE_INFO_TITLE_VARIANTS: Record<
  OrderDateInfoSize,
  TypographyVariants
> = {
  [ORDER_DATE_INFO_SIZES.MD]: TYPOGRAPHY_VARIANTS.BODY_SEMIBOLD,
  [ORDER_DATE_INFO_SIZES.LG]: TYPOGRAPHY_VARIANTS.BODY_LG_SEMIBOLD,
};

export const ORDER_DATE_INFO_DAY_TYPE_SUFFIXES: Partial<
  Record<OrderDateInfoDayType, string>
> = {
  [ORDER_DATE_INFO_DAY_TYPES.WEEKEND]: ORDER_HOLIDAY_SUFFIX,
  [ORDER_DATE_INFO_DAY_TYPES.PUBLIC_HOLIDAY]: ORDER_PUBLIC_HOLIDAY_SUFFIX,
};
