import { CALENDAR_WEEK_START_DAYS } from '@/components/Calendar/shared/constants';

export interface CalendarMonthValue {
  year: number;
  month: number;
}

export interface FormatCalendarYearProps
  extends Pick<CalendarMonthValue, 'year'> {}

export interface FormatCalendarDateLabelProps extends CalendarMonthValue {
  date: number;
  label?: string;
  /** 등록된 기간 이름. 막대 글자는 시작 칸에만 보이지만 이름은 기간 안 모든 날에 붙인다 */
  markedLabel?: string;
}

export type CalendarWeekStartDay =
  (typeof CALENDAR_WEEK_START_DAYS)[keyof typeof CALENDAR_WEEK_START_DAYS];
