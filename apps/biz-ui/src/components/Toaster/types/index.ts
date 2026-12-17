import { HTMLAttributes, RefObject } from 'react';

import { FeedbackToastProps } from '@/components/FeedbackToast';
import { PortalProps } from '@/components/Portal';
import { ToastProps } from '@/components/Toast';
import { TOAST_KINDS } from '@/components/Toaster/constants';

export type ToastKind = (typeof TOAST_KINDS)[keyof typeof TOAST_KINDS];

export interface ToastDurationOption {
  duration?: number | null;
}

export interface ToastIdOption {
  id?: string;
}

export interface ToastIdProps extends Required<ToastIdOption> {}

export interface ShowToastProps
  extends ToastDurationOption,
    ToastIdOption,
    Pick<
      ToastProps,
      'message' | 'iconKey' | 'weight' | 'theme' | 'action' | 'onDismiss'
    > {}

export interface LoadingToastProps
  extends ToastDurationOption,
    ToastIdOption,
    Pick<ToastProps, 'message'> {}

export interface FeedbackToastOption
  extends ToastDurationOption,
    ToastIdOption,
    Pick<FeedbackToastProps, 'message'> {}

export interface EnqueueFeedbackToastProps
  extends FeedbackToastOption,
    Required<Pick<FeedbackToastProps, 'type'>> {}

export interface ToastItemBase
  extends Required<ToastDurationOption>,
    ToastIdProps {
  isClosing: boolean;
}

export interface ToastItemToast
  extends ToastItemBase,
    Required<Pick<ToastProps, 'message' | 'status'>>,
    Pick<ToastProps, 'iconKey' | 'weight' | 'theme' | 'action' | 'onDismiss'> {
  kind: typeof TOAST_KINDS.TOAST;
}

export interface ToastItemFeedback
  extends ToastItemBase,
    Required<Pick<FeedbackToastProps, 'message' | 'type'>> {
  kind: typeof TOAST_KINDS.FEEDBACK;
}

export type ToastItem = ToastItemToast | ToastItemFeedback;

export type EnqueueToastProps = ToastIdOption &
  (
    | Omit<ToastItemToast, 'id' | 'isClosing'>
    | Omit<ToastItemFeedback, 'id' | 'isClosing'>
  );

export interface DismissToastProps extends ToastIdOption {}

export type ToastTimerMap = Map<string, ReturnType<typeof setTimeout>>;

export interface ToastTimerProps extends ToastIdProps {
  timers: ToastTimerMap;
}

export interface ToastTargetProps {
  toast: ToastItem;
}

export interface ToastHeights {
  [id: string]: number;
}

export interface ResolveToastOffsetsProps {
  toasts: readonly ToastItem[];
  heights: ToastHeights;
}

export interface UseToastHeightsProps
  extends Pick<ResolveToastOffsetsProps, 'toasts'> {}

export interface UseToastHeightsEffectProps extends UseToastHeightsProps {
  stackRef: RefObject<HTMLDivElement | null>;
  onMeasure: (heights: ToastHeights) => void;
}

export interface ResolveToastDurationProps extends ToastDurationOption {
  isInteractive: boolean;
}

export interface ToastCloseOption {
  onClose: () => void;
}

export interface ResolveToastActionProps
  extends ToastCloseOption,
    Pick<ToastProps, 'action'> {}

export interface ResolveToastDismissProps
  extends ToastCloseOption,
    Pick<ToastProps, 'onDismiss'> {}

export interface ToasterProps
  extends Pick<PortalProps, 'target'>,
    Pick<HTMLAttributes<HTMLDivElement>, 'className'> {}
