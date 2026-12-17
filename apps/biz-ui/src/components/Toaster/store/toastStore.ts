import {
  TOAST_EMPTY_LIST,
  TOAST_EXIT_MS,
  TOAST_ID_PREFIX,
  TOAST_MAX_VISIBLE,
} from '@/components/Toaster/constants';
import {
  DismissToastProps,
  EnqueueToastProps,
  ToastIdProps,
  ToastItem,
  ToastTargetProps,
  ToastTimerMap,
  ToastTimerProps,
} from '@/components/Toaster/types';
import { isLimitedToast } from '@/components/Toaster/utils';

let visibleToasts: readonly ToastItem[] = TOAST_EMPTY_LIST;
let toastQueue: ToastItem[] = [];
let listeners: (() => void)[] = [];
let toastCount = 0;

const autoDismissTimers: ToastTimerMap = new Map();
const removeTimers: ToastTimerMap = new Map();

const notify = () => listeners.forEach((listener) => listener());

const clearTimer = ({ timers, id }: ToastTimerProps) => {
  const timer = timers.get(id);

  if (!timer) return;

  clearTimeout(timer);
  timers.delete(id);
};

const startAutoDismissTimer = ({ id, duration }: ToastItem) => {
  clearTimer({ timers: autoDismissTimers, id });

  if (duration === null) return;

  autoDismissTimers.set(
    id,
    setTimeout(() => dismissToast({ id }), duration),
  );
};

const showToast = ({ toast }: ToastTargetProps) => {
  visibleToasts = [...visibleToasts, toast];
  startAutoDismissTimer(toast);
};

// 장수 제한은 버튼 있는 장(D)끼리만 센다. 닫히는 중인 장은 자리를 비운 것으로 본다
// 페이드아웃과 대기 장 등장이 겹쳐야 위 장이 출렁이지 않는다
const flushQueue = () => {
  const openCount = visibleToasts.filter(
    (toast) => !toast.isClosing && isLimitedToast({ toast }),
  ).length;
  const openSlots = TOAST_MAX_VISIBLE - openCount;

  if (openSlots <= 0 || !toastQueue.length) return;

  const promoted = toastQueue.slice(0, openSlots);

  toastQueue = toastQueue.slice(openSlots);
  visibleToasts = [...visibleToasts, ...promoted];
  promoted.forEach(startAutoDismissTimer);
};

const removeToast = ({ id }: ToastIdProps) => {
  removeTimers.delete(id);
  visibleToasts = visibleToasts.filter((toast) => toast.id !== id);
  notify();
};

const updateToast = ({ toast }: ToastTargetProps) => {
  const isVisible = visibleToasts.some((item) => item.id === toast.id);

  if (!isVisible && !isLimitedToast({ toast })) {
    toastQueue = toastQueue.filter((item) => item.id !== toast.id);
    showToast({ toast });

    return;
  }

  if (!isVisible) {
    toastQueue = toastQueue.map((item) =>
      item.id === toast.id ? toast : item,
    );

    return;
  }

  clearTimer({ timers: removeTimers, id: toast.id });
  visibleToasts = visibleToasts.map((item) =>
    item.id === toast.id ? toast : item,
  );
  startAutoDismissTimer(toast);
};

export const subscribeToast = (listener: () => void) => {
  listeners = [...listeners, listener];

  return () => {
    listeners = listeners.filter((item) => item !== listener);
  };
};

export const getToastSnapshot = () => visibleToasts;

export const getToastServerSnapshot = () => TOAST_EMPTY_LIST;

export const enqueueToast = ({
  id: requestedId,
  ...props
}: EnqueueToastProps) => {
  toastCount += 1;

  const id = requestedId ?? `${TOAST_ID_PREFIX}-${toastCount}`;
  const toast: ToastItem = { ...props, id, isClosing: false };
  const isExisting = [...visibleToasts, ...toastQueue].some(
    (item) => item.id === id,
  );

  if (isExisting) {
    updateToast({ toast });
  } else if (isLimitedToast({ toast })) {
    toastQueue = [...toastQueue, toast];
    flushQueue();
  } else {
    showToast({ toast });
  }

  notify();

  return id;
};

export const dismissToast = ({ id }: DismissToastProps = {}) => {
  const isQueued = !!id && toastQueue.some((toast) => toast.id === id);

  if (isQueued) {
    toastQueue = toastQueue.filter((toast) => toast.id !== id);

    return;
  }

  const openToasts = visibleToasts.filter((toast) => !toast.isClosing);
  const target = id
    ? visibleToasts.find((toast) => toast.id === id)
    : openToasts[openToasts.length - 1];

  if (!target || target.isClosing) return;

  clearTimer({ timers: autoDismissTimers, id: target.id });
  visibleToasts = visibleToasts.map((toast) =>
    toast.id === target.id ? { ...toast, isClosing: true } : toast,
  );
  removeTimers.set(
    target.id,
    setTimeout(() => removeToast({ id: target.id }), TOAST_EXIT_MS),
  );
  flushQueue();
  notify();
};

export const dismissAllToasts = () => {
  toastQueue = [];
  visibleToasts.forEach(({ id }) => dismissToast({ id }));
};
