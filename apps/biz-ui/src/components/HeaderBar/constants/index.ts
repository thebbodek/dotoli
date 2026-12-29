import clsx from 'clsx';

import { BUTTON_ICON_POSITIONS } from '@/components/Button/shared/constants';
import { ButtonIconPosition } from '@/components/Button/shared/types';
import {
  HeaderBarTheme,
  HeaderBarThemeStyles,
} from '@/components/HeaderBar/types';
import { ICON_WEIGHTS } from '@/components/Icon/constants';
import { TOUCH_TARGET_NARROW_STYLE } from '@/components/shared/constants';
import { TYPOGRAPHY_ELEMENTS } from '@/components/Typography/constants';
import { COLOR_VARIANTS } from '@/variants';

export const HEADER_BAR_TYPES = {
  HOME: 'home',
  NAVIGATION: 'navigation',
  BOTTOM_SHEET: 'bottomSheet',
} as const;

export const HEADER_BAR_THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export const HEADER_BAR_TITLE_ELEMENTS = {
  SPAN: TYPOGRAPHY_ELEMENTS.SPAN,
  H1: TYPOGRAPHY_ELEMENTS.H1,
  H2: TYPOGRAPHY_ELEMENTS.H2,
  H3: TYPOGRAPHY_ELEMENTS.H3,
  H4: TYPOGRAPHY_ELEMENTS.H4,
  H5: TYPOGRAPHY_ELEMENTS.H5,
  H6: TYPOGRAPHY_ELEMENTS.H6,
} as const;

export const HEADER_BAR_DEFAULT_TITLE_ELEMENT = HEADER_BAR_TITLE_ELEMENTS.SPAN;

export const HEADER_BAR_THEME_TRANSITION_STYLE =
  'transition-colors duration-200';

export const HEADER_BAR_BASE_STYLE = clsx(
  'w-full',
  HEADER_BAR_THEME_TRANSITION_STYLE,
);

export const HEADER_BAR_ROW_STYLE = 'relative h-[54px] items-center px-[20px]';

export const HEADER_BAR_ROW_LAYOUT_STYLE = 'flex-h-stack justify-between';

export const HEADER_BAR_NAVIGATION_ROW_LAYOUT_STYLE =
  'grid grid-cols-[1fr_auto_1fr]';

export const HEADER_BAR_BOTTOM_SHEET_STYLE = 'rounded-t-16';

export const HEADER_BAR_TITLE_STYLE = 'min-w-0 truncate';

export const HEADER_BAR_THEMED_TITLE_STYLE = clsx(
  HEADER_BAR_TITLE_STYLE,
  HEADER_BAR_THEME_TRANSITION_STYLE,
);

export const HEADER_BAR_NAVIGATION_TITLE_STYLE = 'text-center';

export const HEADER_BAR_HOME_TITLE_WRAPPER_STYLE = clsx(
  'flex-h-stack min-w-0',
  HEADER_BAR_THEME_TRANSITION_STYLE,
);

export const HEADER_BAR_HOME_TITLE_STYLE = clsx(
  'flex-h-stack relative min-w-0 cursor-pointer items-center gap-1',
  TOUCH_TARGET_NARROW_STYLE,
);

export const HEADER_BAR_CARET_ICON_KEY = 'caret-down';

export const HEADER_BAR_CARET_ICON_WEIGHT = ICON_WEIGHTS.FILL;

export const HEADER_BAR_CARET_STYLE = clsx(
  'shrink-0 text-[13px]',
  HEADER_BAR_THEME_TRANSITION_STYLE,
);

export const HEADER_BAR_TITLE_POPUP_ROLE = 'dialog';

export const HEADER_BAR_TITLE_LOADING_STYLE =
  'flex-h-stack h-[1lh] items-center';

export const HEADER_BAR_TITLE_SKELETON_STYLE =
  'block h-[16px] w-[114px] animate-pulse rounded-6 bg-gray-200 motion-reduce:animate-none';

export const HEADER_BAR_NOTIFICATION_ICON_KEY = 'bell';

export const HEADER_BAR_NOTIFICATION_ICON_WEIGHT = ICON_WEIGHTS.REGULAR;

export const HEADER_BAR_NOTIFICATION_LABEL = '알림';

export const HEADER_BAR_NOTIFICATION_UNREAD_LABEL = '알림, 읽지 않음';

export const HEADER_BAR_NOTIFICATION_LINK_STYLE = clsx(
  'flex-h-stack-center relative size-[40px] shrink-0 cursor-pointer text-[28px]',
  HEADER_BAR_THEME_TRANSITION_STYLE,
);

export const HEADER_BAR_NOTIFICATION_DOT_STYLE =
  'absolute top-[10px] left-[26px] size-[6px] rounded-full bg-blue-600 ring-2 ring-white';

export const HEADER_BAR_BACK_LABEL = '뒤로';

export const HEADER_BAR_BACK_ICON_KEY = 'caret-left';

export const HEADER_BAR_CLOSE_LABEL = '닫기';

export const HEADER_BAR_CLOSE_ICON_KEY = 'x';

export const HEADER_BAR_NAVIGATION_BUTTON_STYLE =
  'flex-h-stack-center relative shrink-0 cursor-pointer gap-[2px] rounded-6 text-gray-800 text-label-bold';

export const HEADER_BAR_NAVIGATION_SLOT_STYLES: Record<
  ButtonIconPosition,
  string
> = {
  [BUTTON_ICON_POSITIONS.LEFT]: 'flex-h-stack justify-start whitespace-nowrap',
  [BUTTON_ICON_POSITIONS.RIGHT]: 'flex-h-stack justify-end whitespace-nowrap',
};

export const HEADER_BAR_NAVIGATION_BUTTON_ICON_STYLE = 'text-gray-400';

export const HEADER_BAR_NAVIGATION_BUTTON_POSITION_STYLES: Record<
  ButtonIconPosition,
  string
> = {
  [BUTTON_ICON_POSITIONS.LEFT]: '',
  [BUTTON_ICON_POSITIONS.RIGHT]: 'flex-row-reverse',
};

export const HEADER_BAR_PROGRESS_TRACK_STYLE =
  'absolute inset-x-0 bottom-0 h-[3px] bg-gray-200';

export const HEADER_BAR_PROGRESS_VALUE_STYLE = 'h-full bg-blue-500';

export const HEADER_BAR_PROGRESS_MIN_STEP = 0;

export const HEADER_BAR_PROGRESS_MIN_RATE = 0;

export const HEADER_BAR_PROGRESS_MAX_RATE = 100;

export const HEADER_BAR_THEME_STYLES: Record<
  HeaderBarTheme,
  HeaderBarThemeStyles
> = {
  [HEADER_BAR_THEMES.LIGHT]: {
    CONTAINER: 'bg-white',
    TITLE: COLOR_VARIANTS.GRAY_800,
    CARET: 'text-gray-400',
    NOTIFICATION_ICON: 'text-gray-800',
  },
  [HEADER_BAR_THEMES.DARK]: {
    CONTAINER: 'bg-transparent',
    TITLE: COLOR_VARIANTS.GRAY_100,
    CARET: 'text-gray-200',
    NOTIFICATION_ICON: 'text-white',
  },
};
