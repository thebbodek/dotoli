import {
  Calendar,
  CALENDAR_DAY_LABEL_THEMES,
  CALENDAR_WEEK_START_DAYS,
  CalendarDateLabel,
  CalendarMarkedRange,
  CalendarProps,
  StickyCalendar,
  Typography,
} from '@bbodek/biz-ui';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

const MONTHS = [
  { year: 2026, month: 6 },
  { year: 2026, month: 7 },
];

// 주말은 컴포넌트가 스스로 붉게 칠하므로 holidays에는 평일 공휴일만 넣는다
const HOLIDAYS = ['2026-06-25'];

const DISABLED_DATES = ['2026-06-01', '2026-06-02', '2026-06-03'];

const RANGE = ['2026-06-13', '2026-06-19'];

const SINGLE = ['2026-06-29'];

const SCREEN_STYLE = 'w-[380px] bg-white px-[20px] outline outline-gray-200';

const SCROLL_PAGE_STYLE =
  'scroll-y flex-v-stack h-[520px] w-[380px] bg-white outline outline-gray-200';

const SCROLL_BODY_STYLE = 'shrink-0 px-[20px]';

const LIST_STYLE = 'flex-v-stack gap-[20px]';

const WEEK_START_PAGE_STYLE =
  'flex-v-stack w-[380px] bg-white outline outline-gray-200';

// 6월은 월요일, 11월은 일요일로 시작해 앞 빈 칸이 0개 · 6개로 갈린다
const WEEK_START_MONTHS = [
  { year: 2026, month: 6 },
  { year: 2026, month: 11 },
];

const GROUP_STYLE = 'flex-v-stack gap-[8px]';

// 오늘을 2026-12-15 로 고정한다. 오늘 판정은 소비 앱이 하고 라벨로 넘긴다
const DATE_LABEL_MONTHS = [
  { year: 2026, month: 12 },
  { year: 2027, month: 1 },
  { year: 2027, month: 3 },
];

const DATE_LABEL_HOLIDAYS = ['2026-12-25', '2027-03-01'];

const DATE_LABEL_DISABLED_DATES = Array.from(
  { length: 14 },
  (_, index) => `2026-12-${String(index + 1).padStart(2, '0')}`,
);

const DATE_LABEL_RANGE = ['2026-12-21', '2026-12-23'];

const DATE_LABELS: readonly CalendarDateLabel[] = [
  {
    dateString: '2026-12-15',
    label: '오늘',
    labelTheme: CALENDAR_DAY_LABEL_THEMES.PRIMARY,
  },
  { dateString: '2026-12-25', label: '성탄절' },
  { dateString: '2027-03-01', label: '삼일절' },
  {
    dateString: '2027-03-02',
    label: '해지일',
    labelTheme: CALENDAR_DAY_LABEL_THEMES.GRAY,
  },
];

const MARKED_MONTHS = [{ year: 2026, month: 12 }];

const MARKED_DISABLED_DATES = [
  '2026-12-28',
  '2026-12-29',
  '2026-12-30',
  '2026-12-31',
];

// 등록된 중지 기간. 마지막 기간은 종료일 상한 밖이라 비활성 칸 위에 그린다
const MARKED_RANGES: readonly CalendarMarkedRange[] = [
  { startDate: '2026-12-14', endDate: '2026-12-16', markedLabel: '주문중지' },
  { startDate: '2026-12-21', endDate: '2026-12-21', markedLabel: '주문중지' },
  { startDate: '2026-12-22', endDate: '2026-12-24', markedLabel: '주문중지' },
  { startDate: '2026-12-28', endDate: '2026-12-30', markedLabel: '주문중지' },
];

const MARKED_DATE_LABELS: readonly CalendarDateLabel[] = [
  {
    dateString: '2026-12-15',
    label: '오늘',
    labelTheme: CALENDAR_DAY_LABEL_THEMES.PRIMARY,
  },
  { dateString: '2026-12-25', label: '공휴일' },
];

const meta = {
  title: 'core/biz-ui/Calendar',
  component: Calendar,
  argTypes: {
    months: {
      control: 'object',
      type: {
        name: 'array',
        required: true,
        value: { name: 'object', value: {} },
      },
      table: { type: { summary: 'CalendarMonthValue[]' } },
    },
    selectedDates: { control: 'object' },
    holidays: { control: 'object' },
    disabledDates: { control: 'object' },
    dateLabels: { control: 'object' },
    markedRanges: { control: 'object' },
    useRange: { control: 'boolean' },
    weekStartDay: {
      control: 'inline-radio',
      options: Object.values(CALENDAR_WEEK_START_DAYS),
      table: { defaultValue: { summary: CALENDAR_WEEK_START_DAYS.SUNDAY } },
    },
    onDateClick: { action: 'dateClick' },
    onDisabledDateClick: { action: 'disabledDateClick' },
  },
  args: {
    months: MONTHS,
    holidays: HOLIDAYS,
    disabledDates: DISABLED_DATES,
    selectedDates: SINGLE,
    useRange: false,
    weekStartDay: CALENDAR_WEEK_START_DAYS.SUNDAY,
  },
} satisfies Meta<CalendarProps>;

export default meta;

type Story = StoryObj<CalendarProps>;

export const Default: Story = {
  render: (args) => (
    <div className={SCREEN_STYLE}>
      <Calendar {...args} />
    </div>
  ),
};

// useRange가 selectedDates의 처음과 끝을 start · end로 잡고 사이를 middle로 채운다
export const Range: Story = {
  parameters: { controls: { disable: true } },
  render: ({ months, holidays, disabledDates }) => (
    <div className={LIST_STYLE}>
      <div className={GROUP_STYLE}>
        <Typography color='gray-500' variant='label-bold'>
          useRange=false · 고른 날짜만 selected
        </Typography>
        <div className={SCREEN_STYLE}>
          <Calendar
            disabledDates={disabledDates}
            holidays={holidays}
            months={months}
            selectedDates={RANGE}
          />
        </div>
      </div>
      <div className={GROUP_STYLE}>
        <Typography color='gray-500' variant='label-bold'>
          useRange=true · 사이가 middle로 이어짐
        </Typography>
        <div className={SCREEN_STYLE}>
          <Calendar
            disabledDates={disabledDates}
            holidays={holidays}
            months={months}
            selectedDates={RANGE}
            useRange
          />
        </div>
      </div>
    </div>
  ),
};

// onDisabledDateClick을 넘기면 disabledDates 칸도 탭을 받는다. 사유 토스트는 소비 앱이 띄운다
export const DisabledDateClick: Story = {
  parameters: { controls: { disable: true } },
  render: ({ months, holidays, disabledDates }) => {
    const [tappedDate, setTappedDate] = useState<string>();

    return (
      <div className={GROUP_STYLE}>
        <Typography color='gray-500' variant='label-bold'>
          {tappedDate
            ? `${tappedDate} 는 고를 수 없는 날`
            : '6/1 ~ 6/3 을 탭해 보세요'}
        </Typography>
        <div className={SCREEN_STYLE}>
          <Calendar
            disabledDates={disabledDates}
            holidays={holidays}
            months={months}
            onDisabledDateClick={({ dateString }) => setTappedDate(dateString)}
          />
        </div>
      </div>
    );
  },
};

// 실제 조합 — StickyCalendar가 위에 붙고 월이 이어서 스크롤된다
export const WithStickyCalendar: Story = {
  parameters: { controls: { disable: true } },
  render: ({ holidays, disabledDates }) => {
    const [year, setYear] = useState(2026);
    const [selectedDates, setSelectedDates] = useState<string[]>([]);

    const onDateClick = ({ dateString }: { dateString: string }) =>
      setSelectedDates((prev) =>
        prev.includes(dateString)
          ? prev.filter((date) => date !== dateString)
          : [...prev, dateString],
      );

    return (
      <div className={SCROLL_PAGE_STYLE}>
        <StickyCalendar
          dateSelectOption={{
            year,
            onPrevYear: () => setYear((prev) => prev - 1),
            onNextYear: () => setYear((prev) => prev + 1),
            onYearClick: () => {},
          }}
          useWeekday
        />
        <div className={SCROLL_BODY_STYLE}>
          <Calendar
            disabledDates={disabledDates}
            holidays={holidays}
            months={[6, 7, 8].map((month) => ({ year, month }))}
            selectedDates={selectedDates}
            onDateClick={onDateClick}
          />
        </div>
      </div>
    );
  },
};

// 시작 요일만 바꿔 나란히 둔다 — 빈 칸 수 · 요일 헤더 순서 · 주말 색이 함께 따라오는지 본다
export const WeekStartDay: Story = {
  parameters: { controls: { disable: true } },
  render: ({ holidays, disabledDates }) => (
    <div className={LIST_STYLE}>
      {Object.values(CALENDAR_WEEK_START_DAYS).map((weekStartDay) => (
        <div className={GROUP_STYLE} key={weekStartDay}>
          <Typography color='gray-500' variant='label-bold'>
            {`weekStartDay=${weekStartDay}`}
          </Typography>
          <div className={WEEK_START_PAGE_STYLE}>
            <StickyCalendar weekStartDay={weekStartDay} useWeekday />
            <div className={SCROLL_BODY_STYLE}>
              <Calendar
                disabledDates={disabledDates}
                holidays={holidays}
                months={WEEK_START_MONTHS}
                weekStartDay={weekStartDay}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  ),
};

// 2027년 1월은 라벨이 없다. 라벨 유무와 상관없이 숫자 높이가 같은지 본다
// 첫 탭은 시작일, 다음 탭은 종료일, 그다음 탭부터 새로 고른다
export const DateLabels: Story = {
  parameters: { controls: { disable: true } },
  render: ({ onDateClick }) => {
    const [selectedDates, setSelectedDates] =
      useState<string[]>(DATE_LABEL_RANGE);

    const onRangeDateClick = ({ dateString }: { dateString: string }) => {
      onDateClick?.({ dateString });
      setSelectedDates((prev) =>
        prev.length === 1 ? [prev[0], dateString].sort() : [dateString],
      );
    };

    return (
      <div className={SCREEN_STYLE}>
        <Calendar
          dateLabels={DATE_LABELS}
          disabledDates={DATE_LABEL_DISABLED_DATES}
          holidays={DATE_LABEL_HOLIDAYS}
          months={DATE_LABEL_MONTHS}
          selectedDates={selectedDates}
          useRange
          onDateClick={onRangeDateClick}
        />
      </div>
    );
  },
};

export const MarkedRanges: Story = {
  parameters: { controls: { disable: true } },
  render: ({ onDateClick }) => {
    const [selectedDates, setSelectedDates] = useState<string[]>([]);

    const onRangeDateClick = ({ dateString }: { dateString: string }) => {
      onDateClick?.({ dateString });
      setSelectedDates((prev) =>
        prev.length === 1 ? [prev[0], dateString].sort() : [dateString],
      );
    };

    return (
      <div className={SCREEN_STYLE}>
        <Calendar
          dateLabels={MARKED_DATE_LABELS}
          disabledDates={MARKED_DISABLED_DATES}
          holidays={DATE_LABEL_HOLIDAYS}
          markedRanges={MARKED_RANGES}
          months={MARKED_MONTHS}
          selectedDates={selectedDates}
          useRange
          onDateClick={onRangeDateClick}
        />
      </div>
    );
  },
};
