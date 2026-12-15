import { ButtonHTMLAttributes, MouseEventHandler } from 'react';

import {
  CALENDAR_DAY_BUTTON_STATES,
  CALENDAR_DAY_LABEL_THEMES,
  CALENDAR_DAY_SELECTED_TYPES,
} from '@/components/Calendar/CalendarDayButton/constants';

export type CalendarDaySelectedType =
  (typeof CALENDAR_DAY_SELECTED_TYPES)[keyof typeof CALENDAR_DAY_SELECTED_TYPES];

export type CalendarDayButtonState =
  (typeof CALENDAR_DAY_BUTTON_STATES)[keyof typeof CALENDAR_DAY_BUTTON_STATES];

export type CalendarDayLabelTheme =
  (typeof CALENDAR_DAY_LABEL_THEMES)[keyof typeof CALENDAR_DAY_LABEL_THEMES];

export type CalendarDayLabelEmphasisTheme = Exclude<
  CalendarDayLabelTheme,
  typeof CALENDAR_DAY_LABEL_THEMES.DEFAULT
>;

export interface CalendarDayButtonProps
  extends Pick<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'className' | 'disabled' | 'onClick' | 'aria-label'
  > {
  day?: string;
  date?: number;
  selectedType?: CalendarDaySelectedType;
  isHoliday?: boolean;
  /** 날짜 아래 10px 라벨. `day` 가 없는 칸(dateOnly)에서만 그린다 */
  label?: string;
  /** 기본은 숫자 색. 선택 · 비활성 칸에서는 무시하고 상태 색을 쓴다 */
  labelTheme?: CalendarDayLabelTheme;
  /** 라벨이 없어도 라벨 자리를 비워 숫자 높이를 맞춘다 */
  hasLabelSlot?: boolean;
  /** 넘기면 비활성 칸도 탭을 받는다. 네이티브 `disabled` 대신 `aria-disabled` 로 그린다 */
  onDisabledClick?: MouseEventHandler<HTMLButtonElement>;
}

export interface ResolveCalendarDayButtonStateProps
  extends Pick<
    CalendarDayButtonProps,
    'disabled' | 'isHoliday' | 'selectedType'
  > {
  hasDay: boolean;
}

export interface ResolveCalendarDayLabelColorProps
  extends Pick<CalendarDayButtonProps, 'labelTheme'> {
  state: CalendarDayButtonState;
}
