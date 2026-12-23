import clsx from 'clsx';

import {
  CALENDAR_DAY_BUTTON_BASE_STYLE,
  CALENDAR_DAY_BUTTON_CURSOR_STYLES,
  CALENDAR_DAY_BUTTON_DAY_OFFSET_STYLE,
  CALENDAR_DAY_BUTTON_LABEL_SLOT_STYLE,
  CALENDAR_DAY_BUTTON_LAYOUT_STYLES,
  CALENDAR_DAY_BUTTON_MARKED_LABEL_LAYER_STYLE,
  CALENDAR_DAY_BUTTON_SELECTED_TYPE_STYLES,
  CALENDAR_DAY_BUTTON_STATE_COLORS,
  CALENDAR_DAY_BUTTON_STATES,
  CALENDAR_DAY_MARKED_BAR_BASE_STYLE,
  CALENDAR_DAY_MARKED_BAR_STYLES,
  CALENDAR_DAY_MARKED_LABEL_STYLE,
  CALENDAR_DAY_MARKED_TYPES,
  CALENDAR_DAY_SELECTED_TYPES,
} from '@/components/Calendar/CalendarDayButton/constants';
import { CalendarDayButtonProps } from '@/components/Calendar/CalendarDayButton/types';
import {
  resolveCalendarDayButtonState,
  resolveCalendarDayLabel,
  resolveCalendarDayLabelColor,
} from '@/components/Calendar/CalendarDayButton/utils';
import { Typography } from '@/components/Typography';
import { COLOR_VARIANTS, TYPOGRAPHY_VARIANTS } from '@/variants';

const CalendarDayButton = ({
  day,
  date,
  selectedType = CALENDAR_DAY_SELECTED_TYPES.NONE,
  isHoliday = false,
  label,
  labelTheme,
  markedType = CALENDAR_DAY_MARKED_TYPES.NONE,
  markedLabel,
  disabled = false,
  className,
  'aria-label': ariaLabel,
  onClick,
  onDisabledClick,
}: CalendarDayButtonProps) => {
  // 네이티브 `disabled` 는 클릭 이벤트를 막는다. 비활성 탭을 받아야 할 때만 `aria-disabled` 로 바꾼다
  const isDisabledClickable = disabled && !!onDisabledClick;
  const hasDay = !!day;
  const hasDate = date !== undefined;
  const isSelected = selectedType !== CALENDAR_DAY_SELECTED_TYPES.NONE;
  const state = resolveCalendarDayButtonState({
    disabled,
    isHoliday,
    selectedType,
    hasDay,
  });
  const color = CALENDAR_DAY_BUTTON_STATE_COLORS[state];
  const valueVariant =
    state === CALENDAR_DAY_BUTTON_STATES.SELECTED
      ? TYPOGRAPHY_VARIANTS.BODY_BOLD
      : TYPOGRAPHY_VARIANTS.BODY;
  const labelContent = resolveCalendarDayLabel({
    hasDay,
    label,
    markedType,
    markedLabel,
    selectedType,
  });

  return (
    <button
      className={clsx(
        className,
        CALENDAR_DAY_BUTTON_BASE_STYLE,
        hasDay
          ? CALENDAR_DAY_BUTTON_LAYOUT_STYLES.WITH_DAY
          : CALENDAR_DAY_BUTTON_LAYOUT_STYLES.DATE_ONLY,
        CALENDAR_DAY_BUTTON_SELECTED_TYPE_STYLES[selectedType],
        // 칸마다 isolate 라 뒤 칸이 앞 칸 위에 그려진다. 넘친 기간 글자가 옆 칸 막대에 가리지 않게 올린다
        labelContent.markedLabel &&
          CALENDAR_DAY_BUTTON_MARKED_LABEL_LAYER_STYLE,
        disabled
          ? CALENDAR_DAY_BUTTON_CURSOR_STYLES.DISABLED
          : CALENDAR_DAY_BUTTON_CURSOR_STYLES.ENABLED,
      )}
      aria-disabled={isDisabledClickable || undefined}
      aria-label={ariaLabel}
      aria-pressed={isSelected}
      disabled={disabled && !isDisabledClickable}
      type='button'
      onClick={disabled ? onDisabledClick : onClick}
    >
      {labelContent.hasMarkedBar && (
        <span
          className={clsx(
            CALENDAR_DAY_MARKED_BAR_BASE_STYLE,
            CALENDAR_DAY_MARKED_BAR_STYLES[markedType],
          )}
          aria-hidden
        />
      )}
      {hasDay && (
        <Typography
          className={clsx(hasDate && CALENDAR_DAY_BUTTON_DAY_OFFSET_STYLE)}
          color={color}
          variant={hasDate ? TYPOGRAPHY_VARIANTS.LABEL : valueVariant}
        >
          {day}
        </Typography>
      )}
      {hasDate && (
        <Typography color={color} variant={valueVariant}>
          {date}
        </Typography>
      )}
      {!hasDay && (
        <span className={CALENDAR_DAY_BUTTON_LABEL_SLOT_STYLE} aria-hidden>
          {labelContent.label && (
            <Typography
              color={resolveCalendarDayLabelColor({ state, labelTheme })}
              variant={TYPOGRAPHY_VARIANTS.CAPTION_XS}
            >
              {labelContent.label}
            </Typography>
          )}
        </span>
      )}
      {labelContent.markedLabel && (
        <span className={CALENDAR_DAY_MARKED_LABEL_STYLE} aria-hidden>
          <Typography
            color={COLOR_VARIANTS.GRAY_600}
            variant={TYPOGRAPHY_VARIANTS.CAPTION_XS}
          >
            {labelContent.markedLabel}
          </Typography>
        </span>
      )}
    </button>
  );
};

export default CalendarDayButton;
