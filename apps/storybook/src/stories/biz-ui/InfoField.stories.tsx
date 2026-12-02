import {
  COLOR_VARIANTS,
  Flex,
  INFO_FIELD_LAYOUTS,
  INFO_FIELD_SIZES,
  InfoField,
  Typography,
} from '@bbodek/biz-ui';
import { Meta, StoryObj } from '@storybook/react';

import { generateArgTypeSummary } from '@/utils/generateArgTypeSummary';

// horizontal은 justify-between이라 폭이 있어야 배치가 보인다. 문서 프레임 값을 쓴다
const DOCUMENT_FRAME_WIDTH = 'w-[304px]';

// 최소 폭이라 라벨이 더 길면 늘어난다. 긴 값이 라벨 폭 + 16px 뒤 영역에서 줄바꿈되는지 본다
const LABEL_WIDTH = 80;

const HIGHLIGHTED_VALUE = (
  <>
    5박스 ➔ <Typography color={COLOR_VARIANTS.BLUE_500}>4박스</Typography>
  </>
);

const meta = {
  title: 'core/biz-ui/Info/InfoField',
  component: InfoField,
  argTypes: {
    label: {
      control: 'text',
      type: { name: 'string', required: true },
    },
    value: {
      control: 'text',
      type: { name: 'string', required: true },
      table: { type: { summary: 'ReactNode' } },
    },
    labelWidth: {
      control: 'number',
      table: { type: { summary: 'number (px)' } },
    },
    layout: {
      control: 'inline-radio',
      options: Object.values(INFO_FIELD_LAYOUTS),
      table: {
        defaultValue: { summary: INFO_FIELD_LAYOUTS.HORIZONTAL },
        type: {
          summary: generateArgTypeSummary({
            options: Object.values(INFO_FIELD_LAYOUTS),
          }),
        },
      },
    },
    size: {
      control: 'inline-radio',
      options: Object.values(INFO_FIELD_SIZES),
      table: {
        defaultValue: { summary: INFO_FIELD_SIZES.MD },
        type: {
          summary: generateArgTypeSummary({
            options: Object.values(INFO_FIELD_SIZES),
          }),
        },
      },
    },
  },
  args: {
    label: '주문번호',
    value: '20260814-0001',
  },
  decorators: [
    (Story) => (
      <div className={DOCUMENT_FRAME_WIDTH}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InfoField>;

export default meta;

type Story = StoryObj<typeof InfoField>;

export const Default: Story = {};

export const Layouts: Story = {
  parameters: { controls: { disable: true }, layout: 'padded' },
  render: ({ label, value }) => (
    <Flex direction='column' gap='24'>
      {Object.values(INFO_FIELD_LAYOUTS).map((layout) => (
        <Flex
          align={{ items: 'start' }}
          direction='column'
          gap='8'
          key={layout}
        >
          <Typography color='gray-500' variant='caption'>
            {layout}
          </Typography>
          <InfoField label={label} layout={layout} value={value} />
        </Flex>
      ))}
    </Flex>
  ),
};

// 행 = layout, 열 = size. sm은 패키지 행이 많은 고정주문 카드처럼 줄 수가 많은 곳에 쓴다
export const Sizes: Story = {
  parameters: { controls: { disable: true }, layout: 'padded' },
  render: ({ label, value }) => (
    <Flex direction='column' gap='24'>
      {Object.values(INFO_FIELD_LAYOUTS).map((layout) =>
        Object.values(INFO_FIELD_SIZES).map((size) => (
          <Flex
            align={{ items: 'start' }}
            direction='column'
            gap='8'
            key={`${layout}-${size}`}
          >
            <Typography color='gray-500' variant='caption'>
              {`${layout} · ${size}`}
            </Typography>
            <InfoField
              label={label}
              layout={layout}
              size={size}
              value={value}
            />
          </Flex>
        )),
      )}
    </Flex>
  ),
};

// 폭을 넘겨도 컨테이너를 벗어나지 않는다. 높이가 고정이 아니라 행이 늘어날 뿐이다
export const LongText: Story = {
  parameters: { controls: { disable: true }, layout: 'padded' },
  render: () => (
    <Flex direction='column' gap='24'>
      {Object.values(INFO_FIELD_LAYOUTS).map((layout) => (
        <Flex
          align={{ items: 'start' }}
          direction='column'
          gap='8'
          key={layout}
        >
          <Typography color='gray-500' variant='caption'>
            {layout}
          </Typography>
          <InfoField
            label='아주 긴 라벨이 들어가는 경우'
            layout={layout}
            value='아주 긴 값이 들어가서 한 줄을 넘기는 경우'
          />
        </Flex>
      ))}
    </Flex>
  ),
};

export const LabelWidth: Story = {
  parameters: { controls: { disable: true }, layout: 'padded' },
  render: () => (
    <Flex direction='column' gap='8'>
      <InfoField
        label='사유'
        labelWidth={LABEL_WIDTH}
        value='겨울방학과 급식실 리모델링 공사로 운영을 잠시 멈춰서 주문을 일단 중지했어요'
      />
      <InfoField
        label='중지 기간'
        labelWidth={LABEL_WIDTH}
        value='2026.12.22 ~ 2027.02.28 (방학과 공사 기간 동안)'
      />
      <InfoField label='등록일' labelWidth={LABEL_WIDTH} value='2026.12.01' />
    </Flex>
  ),
};

// value 는 ReactNode 라 부분 강조 색은 쓰는 쪽이 정한다
export const WithHighlightedValue: Story = {
  args: {
    label: '우유',
    size: INFO_FIELD_SIZES.SM,
    value: HIGHLIGHTED_VALUE,
  },
  parameters: { controls: { disable: true }, layout: 'padded' },
};
