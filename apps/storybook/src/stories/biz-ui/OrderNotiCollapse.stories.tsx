import {
  Flex,
  ORDER_NOTI_COLLAPSE_THEMES,
  OrderNotiCollapse,
  OrderNotiCollapseProps,
} from '@bbodek/biz-ui';
import { Decorator, Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import { generateArgTypeSummary } from '@/utils/generateArgTypeSummary';

const SCREEN_WIDTH = 'w-[380px]';

const LABEL = '주문 중지 · 수정';

const REGISTERED_AT_LABEL = '2026-00-00 16:30 등록';

const REGISTRANT = '뽀득';

const LONG_LABEL = '고정주문 · 종료일 변경 · 매우 긴 세부 유형이 붙는 경우';

const LONG_REGISTRANT = '김뽀득 매니저';

const EXAMPLE_HEADERS: Pick<OrderNotiCollapseProps, 'label' | 'theme'>[] = [
  { label: '주간주문', theme: ORDER_NOTI_COLLAPSE_THEMES.PRIMARY },
  { label: '고정주문', theme: ORDER_NOTI_COLLAPSE_THEMES.PRIMARY },
  {
    label: '고정주문 · 종료일 변경',
    theme: ORDER_NOTI_COLLAPSE_THEMES.PRIMARY,
  },
  { label: '고정주문 · 예정 취소', theme: ORDER_NOTI_COLLAPSE_THEMES.PRIMARY },
  { label: '주문 수정', theme: ORDER_NOTI_COLLAPSE_THEMES.YELLOW },
  { label: '주문 중지', theme: ORDER_NOTI_COLLAPSE_THEMES.RED },
  { label: '주문 중지 · 수정', theme: ORDER_NOTI_COLLAPSE_THEMES.RED },
  { label: '주문 중지 · 취소', theme: ORDER_NOTI_COLLAPSE_THEMES.RED },
];

const withScreenWidth: Decorator = (Story) => (
  <div className={SCREEN_WIDTH}>
    <Story />
  </div>
);

const meta = {
  title: 'core/biz-ui/Order/OrderNotiCollapse',
  component: OrderNotiCollapse,
  decorators: [withScreenWidth],
  argTypes: {
    label: {
      control: 'text',
      type: { name: 'string', required: true },
    },
    theme: {
      control: 'inline-radio',
      options: Object.values(ORDER_NOTI_COLLAPSE_THEMES),
      type: { name: 'string', required: true },
      table: {
        type: {
          summary: generateArgTypeSummary({
            options: Object.values(ORDER_NOTI_COLLAPSE_THEMES),
          }),
        },
      },
    },
    registeredAtLabel: {
      control: 'text',
      type: { name: 'string', required: true },
    },
    registrant: {
      control: 'text',
      type: { name: 'string', required: true },
    },
    isOpen: {
      control: 'boolean',
      type: { name: 'boolean', required: true },
    },
    'aria-controls': { control: 'text' },
    onClick: { action: 'click' },
  },
  args: {
    label: LABEL,
    theme: ORDER_NOTI_COLLAPSE_THEMES.RED,
    registeredAtLabel: REGISTERED_AT_LABEL,
    registrant: REGISTRANT,
    isOpen: false,
  },
} satisfies Meta<OrderNotiCollapseProps>;

export default meta;

type Story = StoryObj<OrderNotiCollapseProps>;

export const Default: Story = {};

export const Themes: Story = {
  parameters: { controls: { disable: true } },
  render: ({ registeredAtLabel, registrant, isOpen, onClick }) => (
    <Flex direction='column'>
      {EXAMPLE_HEADERS.map(({ label, theme }) => (
        <OrderNotiCollapse
          isOpen={isOpen}
          key={label}
          label={label}
          registeredAtLabel={registeredAtLabel}
          registrant={registrant}
          theme={theme}
          onClick={onClick}
        />
      ))}
    </Flex>
  ),
};

export const Interactive: Story = {
  parameters: { controls: { disable: true } },
  render: ({ label, theme, registeredAtLabel, registrant }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <OrderNotiCollapse
        isOpen={isOpen}
        label={label}
        registeredAtLabel={registeredAtLabel}
        registrant={registrant}
        theme={theme}
        onClick={() => setIsOpen(!isOpen)}
      />
    );
  },
};

export const LongText: Story = {
  parameters: { controls: { disable: true } },
  render: ({ theme, isOpen, onClick }) => (
    <OrderNotiCollapse
      isOpen={isOpen}
      label={LONG_LABEL}
      registeredAtLabel='2026-00-00 16:30 등록 · 매우 긴 부가 설명이 붙는 경우'
      registrant={LONG_REGISTRANT}
      theme={theme}
      onClick={onClick}
    />
  ),
};
