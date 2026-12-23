import {
  CALENDAR_DAY_BUTTON_STATE_COLORS,
  CALENDAR_DAY_LABEL_EMPHASIS_COLORS,
  CALENDAR_DAY_LABEL_THEMES,
} from '@/components/Calendar/CalendarDayButton/constants';
import { ResolveCalendarDayLabelColorProps } from '@/components/Calendar/CalendarDayButton/types';

export const resolveCalendarDayLabelColor = ({
  state,
  labelTheme = CALENDAR_DAY_LABEL_THEMES.DEFAULT,
}: ResolveCalendarDayLabelColorProps) => {
  if (labelTheme === CALENDAR_DAY_LABEL_THEMES.DEFAULT) {
    return CALENDAR_DAY_BUTTON_STATE_COLORS[state];
  }

  return CALENDAR_DAY_LABEL_EMPHASIS_COLORS[labelTheme];
};
