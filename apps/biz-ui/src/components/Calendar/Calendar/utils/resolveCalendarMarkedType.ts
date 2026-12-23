import {
  CalendarDayMarked,
  ResolveCalendarMarkedTypeProps,
} from '@/components/Calendar/Calendar/types';
import { CALENDAR_DAY_MARKED_TYPES } from '@/components/Calendar/CalendarDayButton';

export const resolveCalendarMarkedType = ({
  dateString,
  markedRanges = [],
}: ResolveCalendarMarkedTypeProps): CalendarDayMarked => {
  const range = markedRanges.find(
    ({ startDate, endDate }) =>
      dateString >= startDate && dateString <= endDate,
  );

  if (!range) return { markedType: CALENDAR_DAY_MARKED_TYPES.NONE };

  const { startDate, endDate, markedLabel } = range;

  if (startDate === endDate) {
    return { markedType: CALENDAR_DAY_MARKED_TYPES.SINGLE, markedLabel };
  }

  if (dateString === startDate) {
    return { markedType: CALENDAR_DAY_MARKED_TYPES.START, markedLabel };
  }

  if (dateString === endDate) {
    return { markedType: CALENDAR_DAY_MARKED_TYPES.END, markedLabel };
  }

  return { markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE, markedLabel };
};
