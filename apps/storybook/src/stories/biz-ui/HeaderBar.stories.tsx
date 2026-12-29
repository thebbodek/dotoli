import {
  Flex,
  HEADER_BAR_DEFAULT_TITLE_ELEMENT,
  HEADER_BAR_THEMES,
  HEADER_BAR_TITLE_ELEMENTS,
  HEADER_BAR_TYPES,
  HeaderBar,
  Typography,
} from '@bbodek/biz-ui';
import { Meta, StoryObj } from '@storybook/react';

import { generateArgTypeSummary } from '@/utils/generateArgTypeSummary';

const BOOLEAN_VALUES = [false, true];

const DOCUMENT_FRAME_WIDTH = 'w-[380px]';

// dark는 배경 없이 밝은 글자만 남는다. Figma 문서 프레임도 어두운 판 위에 깐다
const DARK_THEME_BACKDROP = 'bg-gray-500';

const HOME_TITLE = '최고의 맛 한식뷔페';

const NAVIGATION_TITLE = '6월 5주 - 7월 1주 주문';

const BOTTOM_SHEET_TITLE = '제목';

const TITLES = {
  [HEADER_BAR_TYPES.HOME]: HOME_TITLE,
  [HEADER_BAR_TYPES.NAVIGATION]: NAVIGATION_TITLE,
  [HEADER_BAR_TYPES.BOTTOM_SHEET]: BOTTOM_SHEET_TITLE,
};

const NAVIGATION_LONG_TITLE =
  '6월 5주 - 7월 1주 주문 · 최고의 맛 한식뷔페 본점 고정주문 확인';

const NOTIFICATION_HREF = '/notifications';

// 세로 가운데선. 타이틀 글자가 행 전체의 가운데에 오는지 눈으로 대조한다
const CENTER_GUIDE_STYLE =
  'pointer-events-none absolute inset-y-0 left-1/2 w-px bg-red-400';

const NAVIGATION_BUTTON_CASES = [
  { label: '뒤로 · 닫기', hasBack: true, hasClose: true },
  { label: '뒤로만', hasBack: true, hasClose: false },
  { label: '닫기만', hasBack: false, hasClose: true },
  { label: '버튼 없음', hasBack: false, hasClose: false },
];

const NAVIGATION_TITLES = [NAVIGATION_TITLE, NAVIGATION_LONG_TITLE];

const PROGRESS_STEPS = [1, 2, 3];

const TOTAL_STEPS = 3;

const noop = () => {};

const meta = {
  title: 'core/biz-ui/HeaderBar',
  component: HeaderBar,
  argTypes: {
    title: {
      control: 'text',
      type: { name: 'string', required: true },
    },
    titleAs: {
      control: 'inline-radio',
      options: Object.values(HEADER_BAR_TITLE_ELEMENTS),
      table: {
        defaultValue: { summary: HEADER_BAR_DEFAULT_TITLE_ELEMENT },
        type: {
          summary: generateArgTypeSummary({
            options: Object.values(HEADER_BAR_TITLE_ELEMENTS),
          }),
        },
      },
    },
    type: {
      control: 'inline-radio',
      options: Object.values(HEADER_BAR_TYPES),
      table: {
        defaultValue: { summary: HEADER_BAR_TYPES.HOME },
        type: {
          summary: generateArgTypeSummary({
            options: Object.values(HEADER_BAR_TYPES),
          }),
        },
      },
    },
    theme: {
      control: 'inline-radio',
      options: Object.values(HEADER_BAR_THEMES),
      table: {
        defaultValue: { summary: HEADER_BAR_THEMES.LIGHT },
        type: {
          summary: generateArgTypeSummary({
            options: Object.values(HEADER_BAR_THEMES),
          }),
        },
      },
    },
    isTitleExpanded: { control: 'boolean' },
    isTitleLoading: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    hasUnreadNotification: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    notificationHref: {
      control: 'text',
      type: { name: 'string' },
      table: { type: { summary: "LinkProps['href']" } },
    },
    progressOption: { control: 'object' },
  },
  args: {
    title: HOME_TITLE,
    type: HEADER_BAR_TYPES.HOME,
    hasUnreadNotification: true,
    notificationHref: NOTIFICATION_HREF,
    onTitleClick: noop,
    onBack: noop,
    onClose: noop,
  },
} satisfies Meta<typeof HeaderBar>;

export default meta;

type Story = StoryObj<typeof HeaderBar>;

export const Default: Story = {
  render: (args) => (
    <Flex className={DOCUMENT_FRAME_WIDTH}>
      <HeaderBar {...args} />
    </Flex>
  ),
};

export const Types: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Flex className={DOCUMENT_FRAME_WIDTH} direction='column' gap='24'>
      {Object.values(HEADER_BAR_TYPES).map((type) => (
        <Flex direction='column' gap='8' key={type}>
          <Typography color='gray-500' variant='label-bold'>
            type = {type}
          </Typography>
          <HeaderBar {...args} title={TITLES[type]} type={type} />
        </Flex>
      ))}
    </Flex>
  ),
};

// dark 심볼은 Figma에 type=home만 있다 (docs/biz-ui/components/header-bar.md)
export const Themes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Flex className={DOCUMENT_FRAME_WIDTH} direction='column' gap='24'>
      {Object.values(HEADER_BAR_THEMES).map((theme) => (
        <Flex direction='column' gap='8' key={theme}>
          <Typography color='gray-500' variant='label-bold'>
            theme = {theme}
          </Typography>
          <Flex
            className={
              theme === HEADER_BAR_THEMES.DARK ? DARK_THEME_BACKDROP : undefined
            }
          >
            <HeaderBar {...args} theme={theme} type={HEADER_BAR_TYPES.HOME} />
          </Flex>
        </Flex>
      ))}
    </Flex>
  ),
};

// onTitleClick을 넘긴 쪽만 화살표가 붙고 버튼이 된다
// isTitleExpanded는 시각이 없다 — aria-expanded는 접근성 트리에서 확인한다
// 미전달(속성 자체가 없는 상태)은 Default 스토리가 덮는다
export const CompanySelector: Story = {
  parameters: { controls: { disable: true } },
  render: ({ onTitleClick, ...args }) => (
    <Flex className={DOCUMENT_FRAME_WIDTH} direction='column' gap='24'>
      {BOOLEAN_VALUES.map((isTitleExpanded) => (
        <Flex direction='column' gap='8' key={`expanded-${isTitleExpanded}`}>
          <Typography color='gray-500' variant='label-bold'>
            onTitleClick 전달 · isTitleExpanded = {String(isTitleExpanded)}
          </Typography>
          <HeaderBar
            {...args}
            isTitleExpanded={isTitleExpanded}
            type={HEADER_BAR_TYPES.HOME}
            onTitleClick={onTitleClick}
          />
        </Flex>
      ))}
      <Flex direction='column' gap='8'>
        <Typography color='gray-500' variant='label-bold'>
          onTitleClick 미전달
        </Typography>
        <HeaderBar {...args} type={HEADER_BAR_TYPES.HOME} />
      </Flex>
    </Flex>
  ),
};

export const UnreadNotification: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Flex className={DOCUMENT_FRAME_WIDTH} direction='column' gap='24'>
      {BOOLEAN_VALUES.map((hasUnreadNotification) => (
        <Flex
          direction='column'
          gap='8'
          key={`unread-${hasUnreadNotification}`}
        >
          <Typography color='gray-500' variant='label-bold'>
            hasUnreadNotification = {String(hasUnreadNotification)}
          </Typography>
          <HeaderBar
            {...args}
            hasUnreadNotification={hasUnreadNotification}
            type={HEADER_BAR_TYPES.HOME}
          />
        </Flex>
      ))}
    </Flex>
  ),
};

export const Progress: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Flex className={DOCUMENT_FRAME_WIDTH} direction='column' gap='24'>
      {PROGRESS_STEPS.map((currentStep) => (
        <Flex direction='column' gap='8' key={currentStep}>
          <Typography color='gray-500' variant='label-bold'>
            {currentStep} / {TOTAL_STEPS}
          </Typography>
          <HeaderBar
            {...args}
            progressOption={{ currentStep, totalSteps: TOTAL_STEPS }}
            title={NAVIGATION_TITLE}
            type={HEADER_BAR_TYPES.NAVIGATION}
          />
        </Flex>
      ))}
    </Flex>
  ),
};

// 버튼이 없는 쪽도 같은 1fr 칸이 남아 타이틀이 행 전체의 가운데에 온다
// 긴 타이틀에 버튼이 한쪽만 있으면 버튼 옆에서 시작해 말줄임된다 (docs/biz-ui/components/header-bar.md)
export const NavigationButtons: Story = {
  parameters: { controls: { disable: true } },
  render: ({ onBack, onClose, ...args }) => (
    <Flex className={DOCUMENT_FRAME_WIDTH} direction='column' gap='24'>
      {NAVIGATION_TITLES.map((title) =>
        NAVIGATION_BUTTON_CASES.map(({ label, hasBack, hasClose }) => (
          <Flex direction='column' gap='8' key={`${title}-${label}`}>
            <Typography color='gray-500' variant='label-bold'>
              {label}
              {title === NAVIGATION_LONG_TITLE && ' · 긴 타이틀'}
            </Typography>
            <Flex className='relative'>
              <HeaderBar
                {...args}
                title={title}
                type={HEADER_BAR_TYPES.NAVIGATION}
                onBack={hasBack ? onBack : undefined}
                onClose={hasClose ? onClose : undefined}
              />
              <span className={CENTER_GUIDE_STYLE} aria-hidden />
            </Flex>
          </Flex>
        )),
      )}
    </Flex>
  ),
};

// type=home 에만 쓴다. 막대 자리에는 제목 · 화살표가 없어 눌러도 아무 일이 없다
export const TitleLoading: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Flex className={DOCUMENT_FRAME_WIDTH} direction='column' gap='24'>
      {Object.values(HEADER_BAR_THEMES).map((theme) => (
        <Flex direction='column' gap='8' key={theme}>
          <Typography color='gray-500' variant='label-bold'>
            isTitleLoading · theme = {theme}
          </Typography>
          <Flex
            className={
              theme === HEADER_BAR_THEMES.DARK ? DARK_THEME_BACKDROP : undefined
            }
          >
            <HeaderBar
              {...args}
              theme={theme}
              type={HEADER_BAR_TYPES.HOME}
              isTitleLoading
            />
          </Flex>
        </Flex>
      ))}
    </Flex>
  ),
};
