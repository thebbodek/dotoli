import clsx from 'clsx';

import { ICON_WEIGHTS, IconProps } from '@/components/Icon';
import {
  OrderNotiCollapseTheme,
  OrderNotiCollapseThemeStyles,
} from '@/components/Order/OrderNotiCollapse/types';
import { MOTION_TIMING_STYLE } from '@/components/shared/constants';
import { COLOR_VARIANTS } from '@/variants';

export const ORDER_NOTI_COLLAPSE_THEMES = {
  PRIMARY: 'primary',
  YELLOW: 'yellow',
  RED: 'red',
} as const;

export const ORDER_NOTI_COLLAPSE_ICON_KEY: IconProps['iconKey'] = 'caret-down';

export const ORDER_NOTI_COLLAPSE_ICON_WEIGHT = ICON_WEIGHTS.FILL;

export const ORDER_NOTI_COLLAPSE_BASE_STYLE =
  'flex-h-stack min-h-[62px] w-full cursor-pointer items-center justify-between gap-[8px] border-t border-gray-100 px-[20px] py-[10px]';

export const ORDER_NOTI_COLLAPSE_HEADING_STYLE = 'flex-v-stack min-w-0';

export const ORDER_NOTI_COLLAPSE_TEXT_STYLE = 'w-full break-keep text-left';

export const ORDER_NOTI_COLLAPSE_TRAILING_STYLE =
  'flex-h-stack shrink-0 items-center gap-[4px]';

export const ORDER_NOTI_COLLAPSE_CARET_WRAPPER_STYLE =
  'flex-h-stack-center size-[24px] shrink-0';

export const ORDER_NOTI_COLLAPSE_CARET_STYLE = clsx(
  'text-[16px] text-gray-400 transition-transform',
  MOTION_TIMING_STYLE,
);

export const ORDER_NOTI_COLLAPSE_OPEN_CARET_STYLE = 'rotate-180';

export const ORDER_NOTI_COLLAPSE_STYLES: Record<
  OrderNotiCollapseTheme,
  OrderNotiCollapseThemeStyles
> = {
  [ORDER_NOTI_COLLAPSE_THEMES.PRIMARY]: {
    CONTAINER: 'bg-gray-50',
    LABEL: COLOR_VARIANTS.BLUE_700,
  },
  [ORDER_NOTI_COLLAPSE_THEMES.YELLOW]: {
    CONTAINER: 'bg-yellow-50',
    LABEL: COLOR_VARIANTS.YELLOW_700,
  },
  [ORDER_NOTI_COLLAPSE_THEMES.RED]: {
    CONTAINER: 'bg-red-50',
    LABEL: COLOR_VARIANTS.RED_700,
  },
};
