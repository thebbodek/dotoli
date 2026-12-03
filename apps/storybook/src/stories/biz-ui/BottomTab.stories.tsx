import {
  BOTTOM_TAB_DEFAULT_VALUE,
  BOTTOM_TAB_VALUES,
  BottomTab,
  BottomTabProps,
  BottomTabValue,
  Flex,
  Typography,
} from '@bbodek/biz-ui';
import { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import { generateArgTypeSummary } from '@/utils/generateArgTypeSummary';

const DOCUMENT_FRAME_WIDTH = 'w-[380px]';

const TAB_HREFS: BottomTabProps['hrefs'] = {
  [BOTTOM_TAB_VALUES.TRANSACTION_HISTORY]: '/transaction-history',
  [BOTTOM_TAB_VALUES.ORDER]: '/order',
  [BOTTOM_TAB_VALUES.MY_INFO]: '/my-info',
};

const meta = {
  title: 'core/biz-ui/BottomTab',
  component: BottomTab,
  argTypes: {
    value: {
      control: 'inline-radio',
      options: Object.values(BOTTOM_TAB_VALUES),
      type: { name: 'string', required: true },
      table: {
        type: {
          summary: generateArgTypeSummary({
            options: Object.values(BOTTOM_TAB_VALUES),
          }),
        },
      },
    },
    hrefs: {
      control: 'object',
      type: { name: 'object', required: true, value: {} },
      table: {
        type: {
          summary: "Partial<Record<BottomTabValue, LinkProps['href']>>",
        },
      },
    },
    hiddenValues: {
      control: 'check',
      options: Object.values(BOTTOM_TAB_VALUES),
      table: { type: { summary: 'readonly BottomTabValue[]' } },
    },
    replace: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    onTabSelect: { action: 'tabSelect' },
  },
  args: {
    value: BOTTOM_TAB_DEFAULT_VALUE,
    hrefs: TAB_HREFS,
  },
} satisfies Meta<BottomTabProps>;

export default meta;

type Story = StoryObj<BottomTabProps>;

export const Default: Story = {
  render: (args) => (
    <Flex className={DOCUMENT_FRAME_WIDTH}>
      <BottomTab {...args} />
    </Flex>
  ),
};

// 라우터가 없는 환경에서 전환만 보여준다. 앱에서는 value를 URL에서 파생시키고
// onTabSelect는 재탭 부수효과에만 쓴다 (docs/biz-ui/components/bottom-tab.md 「API」)
export const Interactive: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [value, setValue] = useState<BottomTabValue>(
      BOTTOM_TAB_DEFAULT_VALUE,
    );

    return (
      <Flex className={DOCUMENT_FRAME_WIDTH}>
        <BottomTab hrefs={TAB_HREFS} value={value} onTabSelect={setValue} />
      </Flex>
    );
  },
};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: ({ onTabSelect }) => (
    <Flex className={DOCUMENT_FRAME_WIDTH} direction='column' gap='12'>
      {Object.values(BOTTOM_TAB_VALUES).map((value) => (
        <Flex direction='column' gap='8' key={value}>
          <Typography color='gray-500' variant='label-bold'>
            value = {value}
          </Typography>
          <BottomTab
            hrefs={TAB_HREFS}
            value={value}
            onTabSelect={onTabSelect}
          />
        </Flex>
      ))}
    </Flex>
  ),
};

// 거래내역은 ver2 범위라 고객앱이 당분간 숨긴다 (시안 [BP] 고객앱 v2 `830:162`)
export const HiddenTransactionHistory: Story = {
  args: {
    hiddenValues: [BOTTOM_TAB_VALUES.TRANSACTION_HISTORY],
  },
  render: (args) => (
    <Flex className={DOCUMENT_FRAME_WIDTH}>
      <BottomTab {...args} />
    </Flex>
  ),
};
