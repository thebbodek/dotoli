import {
  CALENDAR_EMPTY_DAY_STYLE,
  CALENDAR_MONTH_LABEL_COLOR,
  CALENDAR_MONTH_STYLE,
  CALENDAR_WEEK_STYLE,
  CALENDAR_WEEKS_STYLE,
} from '@/components/Calendar/Calendar/constants';
import { CalendarMonthProps } from '@/components/Calendar/Calendar/types';
import {
  generateCalendarMonthWeeks,
  resolveCalendarMarkedType,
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
  markedRanges,
  useRange,
  weekStartDay,
  onDateClick,
  onDisabledDateClick,
}: CalendarMonthProps) => {
  const weeks = generateCalendarMonthWeeks({ year, month, weekStartDay });

  return (
    <div className={CALENDAR_MONTH_STYLE}>
      <Typography
        color={CALENDAR_MONTH_LABEL_COLOR}
        variant={TYPOGRAPHY_VARIANTS.HEADING_5}
      >
        {`${formatCalendarYear({ year })} ${month}${CALENDAR_MONTH_SUFFIX}`}
      </Typography>
      <div className={CALENDAR_WEEKS_STYLE}>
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
              const { markedType, markedLabel } = resolveCalendarMarkedType({
                dateString: cell.dateString,
                markedRanges,
              });

              return (
                <CalendarDayButton
                  aria-label={formatCalendarDateLabel({
                    year,
                    month,
                    date: cell.date,
                    label: dateLabel?.label,
                    markedLabel,
                  })}
                  selectedType={resolveCalendarSelectedType({
                    dateString: cell.dateString,
                    selectedDates,
                    useRange,
                  })}
                  date={cell.date}
                  disabled={disabledSet.has(cell.dateString)}
                  isHoliday={cell.isWeekend || holidaySet.has(cell.dateString)}
                  key={cell.dateString}
                  label={dateLabel?.label}
                  labelTheme={dateLabel?.labelTheme}
                  markedLabel={markedLabel}
                  markedType={markedType}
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
