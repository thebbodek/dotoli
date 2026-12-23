import {
  CALENDAR_DAY_MARKED_LABEL_TYPES,
  CALENDAR_DAY_MARKED_TYPES,
  CALENDAR_DAY_SELECTED_TYPES,
} from '@/components/Calendar/CalendarDayButton/constants';
import {
  CalendarDayLabelContent,
  ResolveCalendarDayLabelProps,
} from '@/components/Calendar/CalendarDayButton/types';

export const resolveCalendarDayLabel = ({
  hasDay,
  label,
  markedType = CALENDAR_DAY_MARKED_TYPES.NONE,
  markedLabel,
  selectedType = CALENDAR_DAY_SELECTED_TYPES.NONE,
}: ResolveCalendarDayLabelProps): CalendarDayLabelContent => {
  // 라벨 · 막대는 dateOnly 에만 있고, 선택 배경이 칸을 통째로 덮어 둘 다 보이지 않는다
  if (hasDay || selectedType !== CALENDAR_DAY_SELECTED_TYPES.NONE) {
    return { hasMarkedBar: false };
  }

  const hasMarkedBar = markedType !== CALENDAR_DAY_MARKED_TYPES.NONE;

  if (markedLabel && CALENDAR_DAY_MARKED_LABEL_TYPES.includes(markedType)) {
    return { hasMarkedBar, markedLabel };
  }

  return { hasMarkedBar, label };
};
