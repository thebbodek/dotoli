import { ButtonHTMLAttributes, MouseEventHandler } from 'react';

import {
  CALENDAR_DAY_BUTTON_STATES,
  CALENDAR_DAY_LABEL_THEMES,
  CALENDAR_DAY_MARKED_TYPES,
  CALENDAR_DAY_SELECTED_TYPES,
} from '@/components/Calendar/CalendarDayButton/constants';

export type CalendarDaySelectedType =
  (typeof CALENDAR_DAY_SELECTED_TYPES)[keyof typeof CALENDAR_DAY_SELECTED_TYPES];

export type CalendarDayMarkedType =
  (typeof CALENDAR_DAY_MARKED_TYPES)[keyof typeof CALENDAR_DAY_MARKED_TYPES];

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
  /** 기본은 숫자 색. 비활성 칸에서도 강조색을 지킨다. 선택 칸은 라벨을 그리지 않는다 */
  labelTheme?: CalendarDayLabelTheme;
  /** 등록된 기간 막대. `day` 가 없는 칸(dateOnly)에서만 그리고, 선택 배경이 덮는다 */
  markedType?: CalendarDayMarkedType;
  /** 막대 시작 칸(`start` · `single`)에 날짜 라벨 대신 그리는 글자 */
  markedLabel?: string;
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

export interface ResolveCalendarDayLabelProps
  extends Pick<
    CalendarDayButtonProps,
    'label' | 'markedType' | 'markedLabel' | 'selectedType'
  > {
  hasDay: boolean;
}

export interface CalendarDayLabelContent
  extends Pick<CalendarDayButtonProps, 'label' | 'markedLabel'> {
  hasMarkedBar: boolean;
}
