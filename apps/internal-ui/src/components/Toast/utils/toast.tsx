import { default as toastBase, ToastOptions } from 'react-hot-toast';

import {
  TOAST_ARIA_PROPS,
  TOAST_DEFAULT_DURATION,
  TOAST_POSITION,
  TOAST_TYPES,
} from '@/components/Toast/constants';
import Toast from '@/components/Toast/Toast';
import {
  CreateToastOption,
  ToastOption,
  ToastProps,
} from '@/components/Toast/types';

const { dismiss, dismissAll, custom } = toastBase;

const createToast = ({
  id,
  toasterId,
  duration = TOAST_DEFAULT_DURATION,
  useClose,
  onClose,
  ...props
}: CreateToastOption) => {
  const handleClose = ({ id }: Pick<ToastOptions, 'id'>) => {
    if (!useClose) return;

    dismiss(id);
    onClose?.();
  };

  return custom(
    (t) => (
      <Toast
        useClose={useClose}
        visible={t.visible}
        onClose={() => handleClose({ id: t.id })}
        {...props}
      />
    ),
    {
      position: TOAST_POSITION,
      duration,
      ariaProps: TOAST_ARIA_PROPS,
      id,
      toasterId,
    },
  );
};

const info = (content: ToastProps['content'], option?: ToastOption) =>
  createToast({ type: TOAST_TYPES.INFO, content, ...option });

const success = (content: ToastProps['content'], option?: ToastOption) =>
  createToast({ type: TOAST_TYPES.SUCCESS, content, ...option });

const warning = (content: ToastProps['content'], option?: ToastOption) =>
  createToast({ type: TOAST_TYPES.WARNING, content, ...option });

const error = (content: ToastProps['content'], option?: ToastOption) =>
  createToast({ type: TOAST_TYPES.ERROR, content, ...option });

export const toast = {
  info,
  success,
  warning,
  error,
  dismiss,
  dismissAll,
};
