import {
  CalendarDayButtonState,
  CalendarDayLabelEmphasisTheme,
  CalendarDayMarkedType,
  CalendarDaySelectedType,
} from '@/components/Calendar/CalendarDayButton/types';
import { COLOR_VARIANTS, ColorVariants } from '@/variants';

export const CALENDAR_DAY_SELECTED_TYPES = {
  NONE: 'none',
  SELECTED: 'selected',
  START: 'start',
  MIDDLE: 'middle',
  END: 'end',
} as const;

export const CALENDAR_DAY_MARKED_TYPES = {
  NONE: 'none',
  START: 'start',
  MIDDLE: 'middle',
  END: 'end',
  SINGLE: 'single',
} as const;

export const CALENDAR_DAY_BUTTON_STATES = {
  DEFAULT: 'default',
  HOLIDAY: 'holiday',
  DISABLED: 'disabled',
  DISABLED_HOLIDAY: 'disabledHoliday',
  SELECTED: 'selected',
} as const;

export const CALENDAR_DAY_LABEL_THEMES = {
  DEFAULT: 'default',
  PRIMARY: 'primary',
  GRAY: 'gray',
} as const;

export const CALENDAR_DAY_BUTTON_FILLED_SELECTED_TYPES: readonly CalendarDaySelectedType[] =
  [
    CALENDAR_DAY_SELECTED_TYPES.SELECTED,
    CALENDAR_DAY_SELECTED_TYPES.START,
    CALENDAR_DAY_SELECTED_TYPES.END,
  ];

export const CALENDAR_DAY_BUTTON_BASE_STYLE =
  'flex-v-stack relative isolate items-center size-[48px] shrink-0 transition-colors';

export const CALENDAR_DAY_BUTTON_LAYOUT_STYLES = {
  WITH_DAY: 'justify-center',
  DATE_ONLY: 'pt-[6px]',
} as const;

export const CALENDAR_DAY_BUTTON_CURSOR_STYLES = {
  ENABLED: 'cursor-pointer',
  DISABLED: 'cursor-not-allowed',
} as const;

export const CALENDAR_DAY_BUTTON_SELECTED_TYPE_STYLES: Record<
  CalendarDaySelectedType,
  string
> = {
  [CALENDAR_DAY_SELECTED_TYPES.NONE]: 'rounded-6',
  [CALENDAR_DAY_SELECTED_TYPES.SELECTED]: 'rounded-6 bg-blue-500',
  [CALENDAR_DAY_SELECTED_TYPES.START]: 'rounded-l-6 bg-blue-500',
  [CALENDAR_DAY_SELECTED_TYPES.MIDDLE]: 'bg-blue-100',
  [CALENDAR_DAY_SELECTED_TYPES.END]: 'rounded-r-6 bg-blue-500',
};

export const CALENDAR_DAY_BUTTON_STATE_COLORS: Record<
  CalendarDayButtonState,
  ColorVariants
> = {
  [CALENDAR_DAY_BUTTON_STATES.DEFAULT]: COLOR_VARIANTS.BLACK,
  [CALENDAR_DAY_BUTTON_STATES.HOLIDAY]: COLOR_VARIANTS.RED_600,
  [CALENDAR_DAY_BUTTON_STATES.DISABLED]: COLOR_VARIANTS.GRAY_400,
  [CALENDAR_DAY_BUTTON_STATES.DISABLED_HOLIDAY]: COLOR_VARIANTS.RED_200,
  [CALENDAR_DAY_BUTTON_STATES.SELECTED]: COLOR_VARIANTS.WHITE,
};

export const CALENDAR_DAY_BUTTON_DAY_OFFSET_STYLE = 'mb-[-2px]';

export const CALENDAR_DAY_LABEL_EMPHASIS_COLORS: Record<
  CalendarDayLabelEmphasisTheme,
  ColorVariants
> = {
  [CALENDAR_DAY_LABEL_THEMES.PRIMARY]: COLOR_VARIANTS.BLUE_500,
  [CALENDAR_DAY_LABEL_THEMES.GRAY]: COLOR_VARIANTS.GRAY_500,
};

// 기간 글자(`CALENDAR_DAY_MARKED_LABEL_STYLE`)와 같은 줄(top 30, 높이 16)에 가운데 정렬로 둔다
export const CALENDAR_DAY_BUTTON_LABEL_SLOT_STYLE =
  'absolute inset-x-0 top-[30px] flex h-[16px] items-center justify-center whitespace-nowrap';

export const CALENDAR_DAY_MARKED_LABEL_TYPES: readonly CalendarDayMarkedType[] =
  [CALENDAR_DAY_MARKED_TYPES.START, CALENDAR_DAY_MARKED_TYPES.SINGLE];

export const CALENDAR_DAY_MARKED_BAR_BASE_STYLE =
  'absolute bottom-[2px] -z-10 h-[16px] bg-gray-100';

export const CALENDAR_DAY_MARKED_BAR_STYLES: Record<
  CalendarDayMarkedType,
  string
> = {
  [CALENDAR_DAY_MARKED_TYPES.NONE]: '',
  [CALENDAR_DAY_MARKED_TYPES.START]: 'right-0 left-[2px] rounded-l-4',
  [CALENDAR_DAY_MARKED_TYPES.MIDDLE]: 'inset-x-0',
  [CALENDAR_DAY_MARKED_TYPES.END]: 'right-[2px] left-0 rounded-r-4',
  [CALENDAR_DAY_MARKED_TYPES.SINGLE]: 'inset-x-[2px] rounded-4',
};

// 글자는 날짜 라벨과 같은 `caption-xs`. 막대(높이 16) 안 세로 가운데에 둔다
export const CALENDAR_DAY_MARKED_LABEL_STYLE =
  'absolute top-[30px] left-[6px] flex h-[16px] items-center whitespace-nowrap';

export const CALENDAR_DAY_BUTTON_MARKED_LABEL_LAYER_STYLE = 'z-[1]';
