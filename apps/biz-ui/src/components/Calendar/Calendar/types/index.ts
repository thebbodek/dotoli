import { HTMLAttributes } from 'react';

import { CalendarDayButtonProps } from '@/components/Calendar/CalendarDayButton';
import {
  CalendarMonthValue,
  CalendarWeekStartDay,
} from '@/components/Calendar/shared';

export interface CalendarDateClickProps {
  dateString: string;
}

export interface CalendarDateLabel
  extends CalendarDateClickProps,
    Required<Pick<CalendarDayButtonProps, 'label'>>,
    Pick<CalendarDayButtonProps, 'labelTheme'> {}

export interface CalendarProps
  extends Pick<HTMLAttributes<HTMLDivElement>, 'className'> {
  months: readonly CalendarMonthValue[];
  selectedDates?: readonly string[];
  holidays?: readonly string[];
  disabledDates?: readonly string[];
  /** 하나라도 있으면 모든 칸에 라벨 자리를 둬서 숫자 높이를 맞춘다 */
  dateLabels?: readonly CalendarDateLabel[];
  useRange?: boolean;
  weekStartDay?: CalendarWeekStartDay;
  onDateClick?: (props: CalendarDateClickProps) => void;
  /** `disabledDates` 칸을 탭했을 때. 넘기지 않으면 비활성 칸은 탭을 받지 않는다 */
  onDisabledDateClick?: (props: CalendarDateClickProps) => void;
}

export interface CalendarMonthProps
  extends CalendarMonthValue,
    Pick<
      CalendarProps,
      'selectedDates' | 'useRange' | 'onDateClick' | 'onDisabledDateClick'
    >,
    Required<Pick<CalendarProps, 'weekStartDay'>> {
  holidaySet: ReadonlySet<string>;
  disabledSet: ReadonlySet<string>;
  dateLabelMap: ReadonlyMap<string, CalendarDateLabel>;
}

export interface GenerateCalendarMonthWeeksProps
  extends CalendarMonthValue,
    Required<Pick<CalendarProps, 'weekStartDay'>> {}

export interface ResolveCalendarSelectedTypeProps
  extends Pick<CalendarProps, 'selectedDates' | 'useRange'>,
    CalendarDateClickProps {}
