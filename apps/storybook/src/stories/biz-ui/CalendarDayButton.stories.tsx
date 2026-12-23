import {
  CALENDAR_DAY_LABEL_THEMES,
  CALENDAR_DAY_MARKED_TYPES,
  CALENDAR_DAY_SELECTED_TYPES,
  CalendarDayButton,
  CalendarDayButtonProps,
  CalendarDaySelectedType,
  Typography,
} from '@bbodek/biz-ui';
import { Meta, StoryObj } from '@storybook/react';

import { generateArgTypeSummary } from '@/utils/generateArgTypeSummary';

const DAY = '월';

const DATE = 29;

const LIST_STYLE = 'flex-v-stack gap-[24px]';

const ROW_STYLE = 'flex-h-stack items-center gap-[12px]';

const GROUP_STYLE = 'flex-v-stack gap-[8px]';

const CELL_STYLE = 'flex-v-stack items-center gap-[4px]';

const RANGE_ROW_STYLE = 'flex-h-stack w-fit';

const HEAD_STYLE = 'w-[120px] shrink-0';

const DISABLED_HOLIDAY_COMBINATIONS = [
  { disabled: false, isHoliday: false, label: 'default' },
  { disabled: false, isHoliday: true, label: 'isHoliday' },
  { disabled: true, isHoliday: false, label: 'disabled' },
  { disabled: true, isHoliday: true, label: 'disabled+홀리데이' },
];

// dateOnly만 5개 값을 전부 갖습니다 (Figma 세트에 dayOnly · dayDate의 range 심볼이 없음)
const RANGE_SEQUENCE: readonly {
  date: number;
  selectedType: CalendarDaySelectedType;
  isHoliday?: boolean;
}[] = [
  { date: 12, selectedType: CALENDAR_DAY_SELECTED_TYPES.NONE },
  { date: 13, selectedType: CALENDAR_DAY_SELECTED_TYPES.START },
  { date: 14, selectedType: CALENDAR_DAY_SELECTED_TYPES.MIDDLE },
  { date: 15, selectedType: CALENDAR_DAY_SELECTED_TYPES.MIDDLE },
  {
    date: 16,
    selectedType: CALENDAR_DAY_SELECTED_TYPES.MIDDLE,
    isHoliday: true,
  },
  { date: 17, selectedType: CALENDAR_DAY_SELECTED_TYPES.END },
  { date: 18, selectedType: CALENDAR_DAY_SELECTED_TYPES.NONE, isHoliday: true },
];

const LABEL_TEXTS = {
  [CALENDAR_DAY_LABEL_THEMES.DEFAULT]: '공휴일',
  [CALENDAR_DAY_LABEL_THEMES.PRIMARY]: '오늘',
  [CALENDAR_DAY_LABEL_THEMES.GRAY]: '해지일',
};

const LABEL_STATE_COMBINATIONS: readonly {
  name: string;
  disabled?: boolean;
  isHoliday?: boolean;
  selectedType?: CalendarDaySelectedType;
}[] = [
  { name: '기본' },
  { name: '휴일', isHoliday: true },
  { name: '비활성', disabled: true },
  { name: '비활성 휴일', disabled: true, isHoliday: true },
  { name: '선택', selectedType: CALENDAR_DAY_SELECTED_TYPES.SELECTED },
  { name: '범위 중간', selectedType: CALENDAR_DAY_SELECTED_TYPES.MIDDLE },
];

const MARKED_LABEL = '주문중지';

const MARKED_LONG_LABEL = '주문 일시중지 기간';

const MARKED_LONG_LABEL_DAYS = [
  { date: 21, markedType: CALENDAR_DAY_MARKED_TYPES.START },
  { date: 22, markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE },
  { date: 23, markedType: CALENDAR_DAY_MARKED_TYPES.END },
  { date: 24 },
  { date: 25, markedType: CALENDAR_DAY_MARKED_TYPES.START },
  {
    date: 26,
    markedType: CALENDAR_DAY_MARKED_TYPES.END,
    selectedType: CALENDAR_DAY_SELECTED_TYPES.SELECTED,
  },
];

// Figma 문서 프레임 302:1168 의 markedType 예시 세 줄
const MARKED_ROWS: readonly {
  name: string;
  days: readonly Pick<
    CalendarDayButtonProps,
    | 'date'
    | 'disabled'
    | 'isHoliday'
    | 'label'
    | 'labelTheme'
    | 'markedType'
    | 'selectedType'
  >[];
}[] = [
  {
    name: '등록된 기간 21~27 · 새로 고르는 범위 23~25',
    days: [
      { date: 21, markedType: CALENDAR_DAY_MARKED_TYPES.START },
      { date: 22, markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE },
      {
        date: 23,
        markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE,
        selectedType: CALENDAR_DAY_SELECTED_TYPES.START,
      },
      {
        date: 24,
        markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE,
        selectedType: CALENDAR_DAY_SELECTED_TYPES.MIDDLE,
      },
      {
        date: 25,
        markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE,
        selectedType: CALENDAR_DAY_SELECTED_TYPES.END,
        label: '오늘',
        labelTheme: CALENDAR_DAY_LABEL_THEMES.PRIMARY,
      },
      { date: 26, markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE },
      { date: 27, markedType: CALENDAR_DAY_MARKED_TYPES.END },
    ],
  },
  {
    name: '등록 21~24 · 22일 오늘 · 23일 공휴일 · 26일 하루짜리 + 오늘(라벨 숨김)',
    days: [
      { date: 21, markedType: CALENDAR_DAY_MARKED_TYPES.START },
      {
        date: 22,
        markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE,
        label: '오늘',
        labelTheme: CALENDAR_DAY_LABEL_THEMES.PRIMARY,
      },
      {
        date: 23,
        markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE,
        isHoliday: true,
        label: '공휴일',
      },
      { date: 24, markedType: CALENDAR_DAY_MARKED_TYPES.END },
      { date: 25 },
      {
        date: 26,
        markedType: CALENDAR_DAY_MARKED_TYPES.SINGLE,
        label: '오늘',
        labelTheme: CALENDAR_DAY_LABEL_THEMES.PRIMARY,
      },
      { date: 27 },
    ],
  },
  {
    name: '맞붙은 두 기간 21~24 · 25~27',
    days: [
      { date: 21, markedType: CALENDAR_DAY_MARKED_TYPES.START },
      { date: 22, markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE },
      { date: 23, markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE },
      { date: 24, markedType: CALENDAR_DAY_MARKED_TYPES.END },
      { date: 25, markedType: CALENDAR_DAY_MARKED_TYPES.START },
      { date: 26, markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE },
      { date: 27, markedType: CALENDAR_DAY_MARKED_TYPES.END },
    ],
  },
  {
    name: '비활성 칸의 막대(종료일 상한 밖 다음 기간)',
    days: [
      { date: 27 },
      { date: 28, disabled: true, markedType: CALENDAR_DAY_MARKED_TYPES.START },
      {
        date: 29,
        disabled: true,
        markedType: CALENDAR_DAY_MARKED_TYPES.MIDDLE,
      },
      { date: 30, disabled: true, markedType: CALENDAR_DAY_MARKED_TYPES.END },
      { date: 31, disabled: true },
    ],
  },
];

const meta = {
  title: 'core/biz-ui/CalendarDayButton',
  component: CalendarDayButton,
  argTypes: {
    day: { control: 'text' },
    date: { control: 'number' },
    selectedType: {
      control: 'inline-radio',
      options: Object.values(CALENDAR_DAY_SELECTED_TYPES),
      table: {
        type: {
          summary: generateArgTypeSummary({
            options: Object.values(CALENDAR_DAY_SELECTED_TYPES),
          }),
        },
        defaultValue: { summary: CALENDAR_DAY_SELECTED_TYPES.NONE },
      },
    },
    isHoliday: { control: 'boolean' },
    label: { control: 'text' },
    labelTheme: {
      control: 'inline-radio',
      options: Object.values(CALENDAR_DAY_LABEL_THEMES),
      table: {
        type: {
          summary: generateArgTypeSummary({
            options: Object.values(CALENDAR_DAY_LABEL_THEMES),
          }),
        },
        defaultValue: { summary: CALENDAR_DAY_LABEL_THEMES.DEFAULT },
      },
    },
    markedType: {
      control: 'inline-radio',
      options: Object.values(CALENDAR_DAY_MARKED_TYPES),
      table: {
        type: {
          summary: generateArgTypeSummary({
            options: Object.values(CALENDAR_DAY_MARKED_TYPES),
          }),
        },
        defaultValue: { summary: CALENDAR_DAY_MARKED_TYPES.NONE },
      },
    },
    markedLabel: { control: 'text' },
    disabled: { control: 'boolean' },
    onClick: { action: 'click' },
    onDisabledClick: { action: 'disabledClick' },
  },
  args: {
    day: DAY,
    date: DATE,
    selectedType: CALENDAR_DAY_SELECTED_TYPES.NONE,
    isHoliday: false,
    disabled: false,
  },
} satisfies Meta<CalendarDayButtonProps>;

export default meta;

type Story = StoryObj<CalendarDayButtonProps>;

export const Default: Story = {};

// day · date 유무가 Figma의 type 축(dayOnly · dayDate · dateOnly)을 대신합니다
export const Types: Story = {
  parameters: { controls: { disable: true } },
  render: ({ onClick }) => (
    <div className={LIST_STYLE}>
      {Object.values([
        CALENDAR_DAY_SELECTED_TYPES.NONE,
        CALENDAR_DAY_SELECTED_TYPES.SELECTED,
      ]).map((selectedType) => (
        <div className={GROUP_STYLE} key={selectedType}>
          <Typography color='gray-500' variant='label-bold'>
            {selectedType}
          </Typography>
          <div className={ROW_STYLE}>
            <div className={CELL_STYLE}>
              <CalendarDayButton
                day={DAY}
                selectedType={selectedType}
                onClick={onClick}
              />
              <Typography color='gray-400' variant='caption'>
                dayOnly
              </Typography>
            </div>
            <div className={CELL_STYLE}>
              <CalendarDayButton
                date={DATE}
                day={DAY}
                selectedType={selectedType}
                onClick={onClick}
              />
              <Typography color='gray-400' variant='caption'>
                dayDate
              </Typography>
            </div>
            <div className={CELL_STYLE}>
              <CalendarDayButton
                date={DATE}
                selectedType={selectedType}
                onClick={onClick}
              />
              <Typography color='gray-400' variant='caption'>
                dateOnly
              </Typography>
            </div>
          </div>
        </div>
      ))}
    </div>
  ),
};

// disabled + isHoliday가 dateOnly에서만 red-200이 되는 것을 본다
// (dayDate는 gray-400 — docs/biz-ui/components/calendar.md 「디자인 확인 필요」)
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: ({ onClick }) => (
    <div className={LIST_STYLE}>
      {Object.values(CALENDAR_DAY_SELECTED_TYPES).map((selectedType) => (
        <div className={GROUP_STYLE} key={selectedType}>
          <Typography color='gray-500' variant='label-bold'>
            {selectedType}
          </Typography>
          <div className={ROW_STYLE}>
            {DISABLED_HOLIDAY_COMBINATIONS.map(
              ({ disabled, isHoliday, label }) => (
                <div className={CELL_STYLE} key={label}>
                  <div className={ROW_STYLE}>
                    <CalendarDayButton
                      date={DATE}
                      day={DAY}
                      disabled={disabled}
                      isHoliday={isHoliday}
                      selectedType={selectedType}
                      onClick={onClick}
                    />
                    <CalendarDayButton
                      date={DATE}
                      disabled={disabled}
                      isHoliday={isHoliday}
                      selectedType={selectedType}
                      onClick={onClick}
                    />
                  </div>
                  <Typography color='gray-400' variant='caption'>
                    {label}
                  </Typography>
                </div>
              ),
            )}
          </div>
        </div>
      ))}
    </div>
  ),
};

// onDisabledClick이 있으면 네이티브 disabled 대신 aria-disabled로 그려 탭을 받는다. 색은 disabled 그대로다
export const DisabledClick: Story = {
  parameters: { controls: { disable: true } },
  render: ({ onClick, onDisabledClick }) => (
    <div className={ROW_STYLE}>
      <div className={CELL_STYLE}>
        <CalendarDayButton date={DATE} day={DAY} disabled onClick={onClick} />
        <Typography color='gray-400' variant='caption'>
          disabled
        </Typography>
      </div>
      <div className={CELL_STYLE}>
        <CalendarDayButton
          date={DATE}
          day={DAY}
          disabled
          onClick={onClick}
          onDisabledClick={onDisabledClick}
        />
        <Typography color='gray-400' variant='caption'>
          disabled + onDisabledClick
        </Typography>
      </div>
    </div>
  ),
};

// start의 왼쪽 · end의 오른쪽만 둥글고 middle은 각져서 띠가 이어지는지 본다
export const Range: Story = {
  parameters: { controls: { disable: true } },
  render: ({ onClick }) => (
    <div className={GROUP_STYLE}>
      <Typography className={HEAD_STYLE} color='gray-500' variant='label-bold'>
        dateOnly · range
      </Typography>
      <div className={RANGE_ROW_STYLE}>
        {RANGE_SEQUENCE.map(({ date, selectedType, isHoliday }) => (
          <CalendarDayButton
            date={date}
            isHoliday={isHoliday}
            key={date}
            selectedType={selectedType}
            onClick={onClick}
          />
        ))}
      </div>
    </div>
  ),
};

// 라벨 색은 숫자 색을 따르고 primary · gray 만 강조한다. 비활성 칸도 강조를 지키고, 선택 칸은 라벨을 그리지 않는다
export const Label: Story = {
  parameters: { controls: { disable: true } },
  render: ({ onClick }) => (
    <div className={LIST_STYLE}>
      {Object.values(CALENDAR_DAY_LABEL_THEMES).map((labelTheme) => (
        <div className={GROUP_STYLE} key={labelTheme}>
          <Typography color='gray-500' variant='label-bold'>
            {`labelTheme=${labelTheme}`}
          </Typography>
          <div className={ROW_STYLE}>
            {LABEL_STATE_COMBINATIONS.map(
              ({ name, disabled, isHoliday, selectedType }) => (
                <div className={CELL_STYLE} key={name}>
                  <CalendarDayButton
                    date={DATE}
                    disabled={disabled}
                    isHoliday={isHoliday}
                    label={LABEL_TEXTS[labelTheme]}
                    labelTheme={labelTheme}
                    selectedType={selectedType}
                    onClick={onClick}
                  />
                  <Typography color='gray-400' variant='caption'>
                    {name}
                  </Typography>
                </div>
              ),
            )}
          </div>
        </div>
      ))}
      <div className={GROUP_STYLE}>
        <Typography color='gray-500' variant='label-bold'>
          라벨 있는 칸 · 없는 칸 · 요일 칸
        </Typography>
        <div className={RANGE_ROW_STYLE}>
          <CalendarDayButton
            date={14}
            label={LABEL_TEXTS[CALENDAR_DAY_LABEL_THEMES.PRIMARY]}
            labelTheme={CALENDAR_DAY_LABEL_THEMES.PRIMARY}
            onClick={onClick}
          />
          <CalendarDayButton date={15} onClick={onClick} />
          <CalendarDayButton date={16} day='수' onClick={onClick} />
        </div>
      </div>
    </div>
  ),
};

// 선택 배경이 막대를 덮고, 시작 칸은 날짜 라벨 대신 기간 글자를 그린다
export const Marked: Story = {
  parameters: { controls: { disable: true } },
  render: ({ onClick }) => (
    <div className={LIST_STYLE}>
      {MARKED_ROWS.map(({ name, days }) => (
        <div className={GROUP_STYLE} key={name}>
          <Typography color='gray-500' variant='label-bold'>
            {name}
          </Typography>
          <div className={RANGE_ROW_STYLE}>
            {days.map((day) => (
              <CalendarDayButton
                {...day}
                key={day.date}
                markedLabel={MARKED_LABEL}
                onClick={onClick}
              />
            ))}
          </div>
        </div>
      ))}
      <div className={GROUP_STYLE}>
        <Typography color='gray-500' variant='label-bold'>
          긴 기간 글자가 옆 칸 막대 · 선택 배경 위로 넘치는지
        </Typography>
        <div className={RANGE_ROW_STYLE}>
          {MARKED_LONG_LABEL_DAYS.map((day) => (
            <CalendarDayButton
              {...day}
              key={day.date}
              markedLabel={MARKED_LONG_LABEL}
              onClick={onClick}
            />
          ))}
        </div>
      </div>
    </div>
  ),
};
