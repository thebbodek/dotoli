import {
  CTA_BUTTON_SIZES,
  CTA_BUTTON_THEMES,
  CTA_BUTTON_VARIANTS,
  CtaButton,
  Flex,
  toast,
  Toaster,
  ToasterProps,
  Typography,
} from '@bbodek/biz-ui';
import { Decorator, Meta, StoryObj } from '@storybook/react';
import { useEffect, useState } from 'react';

const SCREEN_STYLE =
  'flex-v-stack h-[520px] w-[380px] gap-[8px] bg-gray-50 p-[20px]';

const CTA_AREA_STYLE =
  'flex-h-stack fixed inset-x-0 bottom-0 z-[900] bg-white p-[20px] shadow-8';

const CTA_OFFSET = '84px';

const SHORT_DURATION = 3000;

const ICON_KEY = 'check-circle';

const SAME_ID = 'pending-members';

const LOADING_DONE_DELAY = 2000;

const STACK_OVERFLOW_ORDINALS = [
  '첫 번째',
  '두 번째',
  '세 번째',
  '네 번째',
  '다섯 번째',
];

const withScreen: Decorator = (Story) => (
  <div className={SCREEN_STYLE}>
    <Story />
    <Toaster />
  </div>
);

const showTransientToast = () =>
  toast.show({ iconKey: ICON_KEY, message: '주문이 등록되었어요' });

const showPersistentToast = () =>
  toast.show({
    action: { label: '보기', onClick: () => {} },
    iconKey: ICON_KEY,
    message: '주문이 등록되었어요',
    onDismiss: () => {},
  });

const meta = {
  title: 'core/biz-ui/Toaster',
  component: Toaster,
  decorators: [withScreen],
  parameters: { controls: { disable: true } },
  argTypes: {
    target: { control: 'text' },
    className: { control: 'text' },
  },
} satisfies Meta<ToasterProps>;

export default meta;

type Story = StoryObj<ToasterProps>;

export const Default: Story = {
  render: () => (
    <Flex align={{ items: 'start' }} direction='column' gap='8'>
      <CtaButton
        label='A — 버튼 없음 (5초 후 자동 소멸)'
        size={CTA_BUTTON_SIZES.SM}
        onClick={showTransientToast}
      />
      <CtaButton
        label='D — 액션 + 닫기 (조작해야 소멸)'
        size={CTA_BUTTON_SIZES.SM}
        onClick={showPersistentToast}
      />
      <CtaButton
        label='로딩 — dismiss 할 때까지 유지'
        size={CTA_BUTTON_SIZES.SM}
        theme={CTA_BUTTON_THEMES.GRAY}
        onClick={() => toast.loading({ message: '잠시만 기다려주세요' })}
      />
      <CtaButton
        label='예외 — 버튼 없이 유지 (마감 경과)'
        size={CTA_BUTTON_SIZES.SM}
        theme={CTA_BUTTON_THEMES.GRAY}
        onClick={() =>
          toast.show({
            duration: null,
            iconKey: 'warning-circle',
            message: '이번 주 주문 마감이 지났어요',
          })
        }
      />
      <CtaButton
        label='전부 닫기'
        size={CTA_BUTTON_SIZES.SM}
        theme={CTA_BUTTON_THEMES.GRAY}
        variant={CTA_BUTTON_VARIANTS.OUTLINED}
        onClick={() => toast.dismissAll()}
      />
    </Flex>
  ),
};

export const Feedback: Story = {
  render: () => (
    <Flex align={{ items: 'start' }} direction='column' gap='8'>
      <CtaButton
        label='success'
        size={CTA_BUTTON_SIZES.SM}
        onClick={() => toast.success({ message: '6월 5주 주문 완료' })}
      />
      <CtaButton
        label='info'
        size={CTA_BUTTON_SIZES.SM}
        onClick={() => toast.info({ message: '납품일을 입력해주세요' })}
      />
      <CtaButton
        label='warning'
        size={CTA_BUTTON_SIZES.SM}
        onClick={() => toast.warning({ message: '수량을 다시 확인해주세요' })}
      />
      <CtaButton
        label='error'
        size={CTA_BUTTON_SIZES.SM}
        onClick={() => toast.error({ message: '주문에 실패했어요' })}
      />
    </Flex>
  ),
};

// message가 ReactNode라 toast.show 경로에서도 강조부 위치를 소비자가 정한다
export const Highlight: Story = {
  render: () => (
    <Flex align={{ items: 'start' }} direction='column' gap='8'>
      <CtaButton
        label='앞쪽 강조'
        size={CTA_BUTTON_SIZES.SM}
        onClick={() =>
          toast.show({
            iconKey: ICON_KEY,
            message: (
              <>
                <strong>6월 15일</strong> 주문이 등록되었어요
              </>
            ),
          })
        }
      />
      <CtaButton
        label='문장 중간 강조'
        size={CTA_BUTTON_SIZES.SM}
        onClick={() =>
          toast.show({
            iconKey: ICON_KEY,
            message: (
              <>
                주문 <strong>3건</strong>이 등록되었어요
              </>
            ),
          })
        }
      />
    </Flex>
  ),
};

// 내용이 다른 토스트는 가리지 않고 쌓는다. 버튼 있는 장(D)만 최대 3장이고 넘친 D 는 대기, A 는 제한 없이 바로 뜬다
export const Stack: Story = {
  render: () => (
    <Flex align={{ items: 'start' }} direction='column' gap='8'>
      <Typography color='gray-500' variant='label-bold'>
        새 장이 맨 아래에 뜨고 먼저 뜬 장은 위로 밀립니다
      </Typography>
      <CtaButton
        label='A 한 장 더'
        size={CTA_BUTTON_SIZES.SM}
        onClick={showTransientToast}
      />
      <CtaButton
        label='D 한 장 더'
        size={CTA_BUTTON_SIZES.SM}
        onClick={showPersistentToast}
      />
      <Typography color='gray-500' variant='label-bold'>
        한 장이 닫히면 나머지가 자리를 채웁니다
      </Typography>
      <CtaButton
        label='A · D · 두 줄 A 연속'
        size={CTA_BUTTON_SIZES.SM}
        onClick={() => {
          toast.show({ iconKey: ICON_KEY, message: '초대 결과를 확인했어요' });
          toast.show({
            action: { label: '보기', onClick: () => {} },
            iconKey: ICON_KEY,
            message: '새 참여 요청이 있어요',
            onDismiss: () => {},
          });
          toast.show({
            duration: SHORT_DURATION,
            iconKey: ICON_KEY,
            message: '권한이 변경되었어요\n3초 뒤에 사라져요',
          });
        }}
      />
      <Typography color='gray-500' variant='label-bold'>
        D 는 3장까지 — 다섯 장 띄우고 하나씩 닫아 보세요
      </Typography>
      <CtaButton
        label='D 다섯 장 연속'
        size={CTA_BUTTON_SIZES.SM}
        onClick={() => {
          STACK_OVERFLOW_ORDINALS.forEach((ordinal) =>
            toast.show({ message: `${ordinal} D`, onDismiss: () => {} }),
          );
        }}
      />
      <CtaButton
        label='D 가 꽉 차도 A 는 바로'
        size={CTA_BUTTON_SIZES.SM}
        theme={CTA_BUTTON_THEMES.GRAY}
        onClick={() => toast.success({ message: '초대를 보냈어요' })}
      />
      <CtaButton
        label='전부 닫기'
        size={CTA_BUTTON_SIZES.SM}
        theme={CTA_BUTTON_THEMES.GRAY}
        variant={CTA_BUTTON_VARIANTS.OUTLINED}
        onClick={() => toast.dismissAll()}
      />
    </Flex>
  ),
};

// 같은 id 는 새 장을 쌓지 않고 그 장의 내용만 바꾼다. 등장 모션 없이 소멸 타이머만 다시 돈다
export const SameId: Story = {
  render: () => {
    const [count, setCount] = useState(0);

    const showCountToast = () => {
      const next = count + 1;

      setCount(next);
      toast.show({
        id: SAME_ID,
        iconKey: ICON_KEY,
        message: (
          <>
            승인 대기 멤버 <strong>{next}명</strong>
          </>
        ),
      });
    };

    return (
      <Flex align={{ items: 'start' }} direction='column' gap='8'>
        <Typography color='gray-500' variant='label-bold'>
          같은 id — 한 장에서 숫자만 바뀝니다
        </Typography>
        <CtaButton
          label='같은 id 로 띄우기'
          size={CTA_BUTTON_SIZES.SM}
          onClick={showCountToast}
        />
        <CtaButton
          label='다른 장 띄우기'
          size={CTA_BUTTON_SIZES.SM}
          theme={CTA_BUTTON_THEMES.GRAY}
          onClick={showTransientToast}
        />
        <Typography color='gray-500' variant='label-bold'>
          로딩을 같은 id 의 결과로 바꾸기
        </Typography>
        <CtaButton
          label='로딩 → 2초 뒤 완료'
          size={CTA_BUTTON_SIZES.SM}
          onClick={() => {
            const id = toast.loading({ message: '저장하고 있어요' });

            setTimeout(
              () =>
                toast.show({ id, iconKey: ICON_KEY, message: '저장했어요' }),
              LOADING_DONE_DELAY,
            );
          }}
        />
        <CtaButton
          label='같은 id 닫기'
          size={CTA_BUTTON_SIZES.SM}
          theme={CTA_BUTTON_THEMES.GRAY}
          variant={CTA_BUTTON_VARIANTS.OUTLINED}
          onClick={() => toast.dismiss({ id: SAME_ID })}
        />
      </Flex>
    );
  },
};

export const OnDismiss: Story = {
  render: () => {
    const [dismissCount, setDismissCount] = useState(0);

    const handleDismiss = () => setDismissCount((prev) => prev + 1);

    return (
      <Flex align={{ items: 'start' }} direction='column' gap='8'>
        <Typography color='gray-500' variant='label-bold'>
          onDismiss 호출 {dismissCount}회
        </Typography>
        <CtaButton
          label='× 로 닫기 — 1회 늘어남'
          size={CTA_BUTTON_SIZES.SM}
          onClick={() =>
            toast.show({
              iconKey: ICON_KEY,
              message: '× 를 눌러 닫아 보세요',
              onDismiss: handleDismiss,
            })
          }
        />
        <CtaButton
          label='액션으로 닫기 — 그대로'
          size={CTA_BUTTON_SIZES.SM}
          onClick={() =>
            toast.show({
              action: { label: '확인', onClick: () => {} },
              iconKey: ICON_KEY,
              message: '확인을 눌러 닫아 보세요',
              onDismiss: handleDismiss,
            })
          }
        />
        <CtaButton
          label='자동 소멸 — 그대로'
          size={CTA_BUTTON_SIZES.SM}
          theme={CTA_BUTTON_THEMES.GRAY}
          onClick={() =>
            toast.show({
              duration: SHORT_DURATION,
              iconKey: ICON_KEY,
              message: '3초 뒤에 사라져요',
              onDismiss: handleDismiss,
            })
          }
        />
        <CtaButton
          label='toast.dismiss() — 그대로'
          size={CTA_BUTTON_SIZES.SM}
          theme={CTA_BUTTON_THEMES.GRAY}
          variant={CTA_BUTTON_VARIANTS.OUTLINED}
          onClick={() => toast.dismiss()}
        />
      </Flex>
    );
  },
};

// 「CTA가 있을때는 CTA 상단으로 노출」 — 화면이 :root에 --toast-offset을 세팅한다
export const CtaOffset: Story = {
  render: () => {
    const [hasCta, setHasCta] = useState(false);

    useEffect(() => {
      const { style } = document.documentElement;

      if (hasCta) {
        style.setProperty('--toast-offset', CTA_OFFSET);
      } else {
        style.removeProperty('--toast-offset');
      }

      return () => {
        style.removeProperty('--toast-offset');
      };
    }, [hasCta]);

    return (
      <Flex align={{ items: 'start' }} direction='column' gap='8'>
        <CtaButton
          label={hasCta ? 'CTA 걷기' : 'CTA 깔기'}
          size={CTA_BUTTON_SIZES.SM}
          theme={CTA_BUTTON_THEMES.GRAY}
          onClick={() => setHasCta((prev) => !prev)}
        />
        <CtaButton
          label='토스트 띄우기'
          size={CTA_BUTTON_SIZES.SM}
          onClick={showTransientToast}
        />
        {hasCta && (
          <div className={CTA_AREA_STYLE}>
            <CtaButton className='w-full' label='주문하기' />
          </div>
        )}
      </Flex>
    );
  },
};
