import clsx from 'clsx';

import {
  CALENDAR_EMPTY_DAY_STYLE,
  CALENDAR_MONTH_LABEL_COLOR,
  CALENDAR_MONTH_STYLE,
  CALENDAR_WEEK_STYLE,
  CALENDAR_WEEKS_LABEL_SLOT_STYLE,
  CALENDAR_WEEKS_STYLE,
} from '@/components/Calendar/Calendar/constants';
import { CalendarMonthProps } from '@/components/Calendar/Calendar/types';
import {
  generateCalendarMonthWeeks,
  resolveCalendarSelectedType,
} from '@/components/Calendar/Calendar/utils';
import { CalendarDayButton } from '@/components/Calendar/CalendarDayButton';
import {
  CALENDAR_MONTH_SUFFIX,
  formatCalendarDateLabel,
  formatCalendarYear,
} from '@/components/Calendar/shared';
import { Typography } from '@/components/Typography';
import { TYPOGRAPHY_VARIANTS } from '@/variants';

const CalendarMonth = ({
  year,
  month,
  selectedDates,
  holidaySet,
  disabledSet,
  dateLabelMap,
  useRange,
  weekStartDay,
  onDateClick,
  onDisabledDateClick,
}: CalendarMonthProps) => {
  const weeks = generateCalendarMonthWeeks({ year, month, weekStartDay });
  const hasLabelSlot = dateLabelMap.size > 0;

  return (
    <div className={CALENDAR_MONTH_STYLE}>
      <Typography
        color={CALENDAR_MONTH_LABEL_COLOR}
        variant={TYPOGRAPHY_VARIANTS.HEADING_5}
      >
        {`${formatCalendarYear({ year })} ${month}${CALENDAR_MONTH_SUFFIX}`}
      </Typography>
      <div
        className={clsx(
          CALENDAR_WEEKS_STYLE,
          hasLabelSlot && CALENDAR_WEEKS_LABEL_SLOT_STYLE,
        )}
      >
        {weeks.map((week, weekIndex) => (
          <div className={CALENDAR_WEEK_STYLE} key={weekIndex}>
            {week.map((cell, cellIndex) => {
              if (!cell) {
                return (
                  <div
                    className={CALENDAR_EMPTY_DAY_STYLE}
                    key={cellIndex}
                    aria-hidden
                  />
                );
              }

              const dateLabel = dateLabelMap.get(cell.dateString);

              return (
                <CalendarDayButton
                  aria-label={formatCalendarDateLabel({
                    year,
                    month,
                    date: cell.date,
                    label: dateLabel?.label,
                  })}
                  selectedType={resolveCalendarSelectedType({
                    dateString: cell.dateString,
                    selectedDates,
                    useRange,
                  })}
                  date={cell.date}
                  disabled={disabledSet.has(cell.dateString)}
                  hasLabelSlot={hasLabelSlot}
                  isHoliday={cell.isWeekend || holidaySet.has(cell.dateString)}
                  key={cell.dateString}
                  label={dateLabel?.label}
                  labelTheme={dateLabel?.labelTheme}
                  onDisabledClick={
                    onDisabledDateClick
                      ? () =>
                          onDisabledDateClick({ dateString: cell.dateString })
                      : undefined
                  }
                  onClick={() => onDateClick?.({ dateString: cell.dateString })}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarMonth;
