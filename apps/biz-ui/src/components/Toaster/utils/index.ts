import { ToastAction, ToastProps } from '@/components/Toast';
import {
  TOAST_AUTO_DISMISS_MS,
  TOAST_KINDS,
  TOAST_STACK_GAP,
} from '@/components/Toaster/constants';
import {
  ResolveToastActionProps,
  ResolveToastDismissProps,
  ResolveToastDurationProps,
  ResolveToastOffsetsProps,
  ToastHeights,
  ToastTargetProps,
} from '@/components/Toaster/types';

export const resolveToastDuration = ({
  duration,
  isInteractive,
}: ResolveToastDurationProps) => {
  if (duration !== undefined) return duration;

  return isInteractive ? null : TOAST_AUTO_DISMISS_MS;
};

export const resolveToastAction = ({
  action,
  onClose,
}: ResolveToastActionProps): ToastAction | undefined => {
  if (!action) return undefined;

  return {
    label: action.label,
    onClick: (event) => {
      try {
        action.onClick(event);
      } finally {
        onClose();
      }
    },
  };
};

export const resolveToastDismiss = ({
  onDismiss,
  onClose,
}: ResolveToastDismissProps): ToastProps['onDismiss'] => {
  if (!onDismiss) return undefined;

  return () => {
    try {
      onDismiss();
    } finally {
      onClose();
    }
  };
};

export const resolveToastOffsets = ({
  toasts,
  heights,
}: ResolveToastOffsetsProps) => {
  let accumulated = 0;

  return toasts.reduceRight<ToastHeights>((offsets, toast) => {
    offsets[toast.id] = accumulated;

    if (!toast.isClosing) {
      accumulated += (heights[toast.id] ?? 0) + TOAST_STACK_GAP;
    }

    return offsets;
  }, {});
};

// 최대 장수 · 대기열은 사용자가 닫아야 사라지는 장(버튼 있는 D)에만 건다
export const isLimitedToast = ({ toast }: ToastTargetProps) =>
  toast.kind === TOAST_KINDS.TOAST && (!!toast.action || !!toast.onDismiss);
