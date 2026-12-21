import { INPUT_LABEL_STATES } from '@/components/Input/shared/constants';
import { InputLabelState } from '@/components/Input/shared/types';

export const INPUT_FIELD_TYPES = {
  TEXT: 'text',
  PASSWORD: 'password',
  VERIFY: 'verify',
  SELECT: 'select',
} as const;

export const INPUT_FIELD_ICON_KEYS = {
  CLEAR: 'x-circle',
  PASSWORD_HIDDEN: 'eye-slash',
  PASSWORD_VISIBLE: 'eye',
  SELECT: 'caret-down',
  SELECT_OPEN: 'caret-up',
} as const;

export const INPUT_FIELD_ARIA_LABELS = {
  CLEAR: '입력 지우기',
  PASSWORD_SHOW: '비밀번호 표시',
  PASSWORD_HIDE: '비밀번호 숨기기',
} as const;

export const INPUT_FIELD_VERIFY_LABEL = '확인';

export const INPUT_FIELD_SELECT_POPUP_ROLE = 'dialog';

export const INPUT_FIELD_ROOT_STYLE = 'flex-v-stack gap-[6px]';

export const INPUT_FIELD_BOX_STYLE =
  'flex-h-stack w-full items-center gap-[8px] px-[18px] py-[12px]';

export const INPUT_FIELD_INPUT_BOX_STYLE = 'h-[70px]';

export const INPUT_FIELD_SELECT_BOX_STYLE = 'min-h-[70px]';

export const INPUT_FIELD_CONTENT_STYLE = 'relative h-[46px] min-w-0 flex-1';

export const INPUT_FIELD_SELECT_CONTENT_STYLE =
  'flex-v-stack relative min-h-[46px] min-w-0 flex-1 justify-end';

export const INPUT_FIELD_LABEL_BASE_STYLE =
  'absolute inset-x-0 block truncate text-left transition-all duration-150';

export const INPUT_FIELD_LABEL_POSITION_STYLES: Record<
  InputLabelState,
  string
> = {
  [INPUT_LABEL_STATES.ACTIVE]: 'top-0 text-label',
  [INPUT_LABEL_STATES.IDLE]: 'top-1/2 -translate-y-1/2 text-body-lg-semibold',
};

export const INPUT_FIELD_VALUE_ROW_STYLE =
  'flex-h-stack absolute inset-x-0 bottom-0 items-center gap-[8px]';

// 라벨(20.3)과 값(26.1)을 둘 다 흐름에 두면 46.4라 한 줄도 틀이 커진다. 라벨은 absolute 로 두고
// 값 줄만 justify-end 로 바닥에 붙여, 한 줄은 기존 자리(19.9~46)에 두고 두 줄부터 늘어나게 한다
export const INPUT_FIELD_SELECT_VALUE_ROW_STYLE = 'flex-h-stack pt-[19px]';

export const INPUT_FIELD_INPUT_STYLE =
  'w-full min-w-0 truncate bg-transparent p-0 text-body-lg-semibold outline-none disabled:cursor-not-allowed';

export const INPUT_FIELD_SELECT_VALUE_STYLE =
  'w-full text-left text-body-lg-semibold break-keep wrap-break-word whitespace-pre-line';

export const INPUT_FIELD_SELECT_PLACEHOLDER_STYLE =
  'w-full text-left text-body-lg-semibold break-keep wrap-break-word whitespace-pre-line text-gray-300';

export const INPUT_FIELD_CARET_STYLE = 'shrink-0 text-[18px] text-gray-400';
