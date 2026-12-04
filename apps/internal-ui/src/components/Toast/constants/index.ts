import { ButtonProps } from '@/components/Button';
import { ToastType } from '@/components/Toast/types';

export const TOAST_TYPES = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
} as const;

export const TOAST_TYPE_ICON_PROPS = {
  [TOAST_TYPES.INFO]: { iconKey: 'info', color: 'text-in-primary-04' },
  [TOAST_TYPES.SUCCESS]: {
    iconKey: 'check-circle',
    color: 'text-in-green-04',
  },
  [TOAST_TYPES.WARNING]: {
    iconKey: 'warning-circle',
    color: 'text-in-yellow-04',
  },
  [TOAST_TYPES.ERROR]: { iconKey: 'x-circle', color: 'text-in-red-04' },
} as const;

export const TOAST_TYPE_ACTION_BUTTON_THEME: Record<
  ToastType,
  ButtonProps['theme']
> = {
  [TOAST_TYPES.INFO]: 'primary',
  [TOAST_TYPES.SUCCESS]: 'green',
  [TOAST_TYPES.WARNING]: 'yellow',
  [TOAST_TYPES.ERROR]: 'red',
};

export const TOAST_DEFAULT_DURATION = 2000;

export const TOAST_POSITION = 'top-center';

export const TOAST_ARIA_PROPS = {
  role: 'alert',
  'aria-live': 'assertive',
} as const;

export const TOASTER_CONTAINER_CLASS_NAME = 'toaster';

export const TOASTER_CONTAINER_STYLE = {
  top: 20,
  left: 20,
  bottom: 20,
  right: 20,
} as const;
