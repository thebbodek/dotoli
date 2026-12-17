import { FEEDBACK_TOAST_TYPES } from '@/components/FeedbackToast';
import { TOAST_STATUSES } from '@/components/Toast';
import { TOAST_KINDS } from '@/components/Toaster/constants';
import {
  dismissAllToasts,
  dismissToast,
  enqueueToast,
} from '@/components/Toaster/store';
import {
  EnqueueFeedbackToastProps,
  FeedbackToastOption,
  LoadingToastProps,
  ShowToastProps,
} from '@/components/Toaster/types';
import { resolveToastDuration } from '@/components/Toaster/utils';

const show = ({
  id,
  message,
  iconKey,
  weight,
  theme,
  action,
  onDismiss,
  duration,
}: ShowToastProps) =>
  enqueueToast({
    id,
    kind: TOAST_KINDS.TOAST,
    status: TOAST_STATUSES.INFO,
    message,
    iconKey,
    weight,
    theme,
    action,
    onDismiss,
    duration: resolveToastDuration({
      duration,
      isInteractive: !!action || !!onDismiss,
    }),
  });

const loading = ({ id, message, duration = null }: LoadingToastProps) =>
  enqueueToast({
    id,
    kind: TOAST_KINDS.TOAST,
    status: TOAST_STATUSES.LOADING,
    message,
    duration,
  });

const feedback = ({ id, type, message, duration }: EnqueueFeedbackToastProps) =>
  enqueueToast({
    id,
    kind: TOAST_KINDS.FEEDBACK,
    type,
    message,
    duration: resolveToastDuration({ duration, isInteractive: false }),
  });

export const toast = {
  show,
  loading,
  success: ({ id, message, duration }: FeedbackToastOption) =>
    feedback({ id, type: FEEDBACK_TOAST_TYPES.SUCCESS, message, duration }),
  info: ({ id, message, duration }: FeedbackToastOption) =>
    feedback({ id, type: FEEDBACK_TOAST_TYPES.INFO, message, duration }),
  warning: ({ id, message, duration }: FeedbackToastOption) =>
    feedback({ id, type: FEEDBACK_TOAST_TYPES.WARNING, message, duration }),
  error: ({ id, message, duration }: FeedbackToastOption) =>
    feedback({ id, type: FEEDBACK_TOAST_TYPES.ERROR, message, duration }),
  dismiss: dismissToast,
  dismissAll: dismissAllToasts,
};
