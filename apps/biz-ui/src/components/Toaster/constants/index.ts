import { ToastProps } from '@/components/Toast';
import { ToastItem } from '@/components/Toaster/types';

export const TOAST_KINDS = {
  TOAST: 'toast',
  FEEDBACK: 'feedback',
} as const;

export const TOAST_AUTO_DISMISS_MS = 5000;

export const TOAST_EXIT_MS = 200;

export const TOAST_ID_PREFIX = 'toast';

export const TOAST_MAX_VISIBLE = 3;

export const TOAST_STACK_GAP = 8;

export const TOAST_EMPTY_LIST: readonly ToastItem[] = Object.freeze([]);

export const TOASTER_ROLE: ToastProps['role'] = 'status';

export const TOASTER_ITEM_ROLE: ToastProps['role'] = 'none';

export const TOASTER_BASE_STYLE =
  'safe-area-bottom pointer-events-none fixed inset-x-0 bottom-0 z-[1100] px-[20px]';

export const TOASTER_STACK_STYLE =
  'relative mb-[calc(20px+var(--toast-offset,0px))]';

export const TOASTER_ITEM_STYLE =
  'flex-h-stack pointer-events-auto absolute inset-x-0 bottom-0 min-w-0 justify-center transition-transform duration-200 ease-[cubic-bezier(0,0,0.5,1)]';

export const TOASTER_ITEM_CLOSING_STYLE = 'animate-toast-out';

export const TOASTER_ITEM_CONTENT_STYLE = 'contents';
