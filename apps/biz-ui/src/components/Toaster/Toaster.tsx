import clsx from 'clsx';
import { useSyncExternalStore } from 'react';

import { FeedbackToast } from '@/components/FeedbackToast';
import { Portal } from '@/components/Portal';
import { Toast } from '@/components/Toast';
import {
  TOAST_KINDS,
  TOASTER_BASE_STYLE,
  TOASTER_ITEM_CLOSING_STYLE,
  TOASTER_ITEM_CONTENT_STYLE,
  TOASTER_ITEM_ROLE,
  TOASTER_ITEM_STYLE,
  TOASTER_ROLE,
  TOASTER_STACK_STYLE,
} from '@/components/Toaster/constants';
import { useToastHeights } from '@/components/Toaster/hooks';
import {
  dismissToast,
  getToastServerSnapshot,
  getToastSnapshot,
  subscribeToast,
} from '@/components/Toaster/store';
import { ToasterProps } from '@/components/Toaster/types';
import {
  resolveToastAction,
  resolveToastDismiss,
  resolveToastOffsets,
} from '@/components/Toaster/utils';

const Toaster = ({ target, className }: ToasterProps) => {
  const toasts = useSyncExternalStore(
    subscribeToast,
    getToastSnapshot,
    getToastServerSnapshot,
  );
  const { stackRef, heights } = useToastHeights({ toasts });
  const offsets = resolveToastOffsets({ toasts, heights });

  return (
    <Portal target={target}>
      <div
        aria-atomic={false}
        className={clsx(className, TOASTER_BASE_STYLE)}
        role={TOASTER_ROLE}
      >
        <div className={TOASTER_STACK_STYLE} ref={stackRef}>
          {toasts.map((toast) => (
            <div
              className={clsx(
                TOASTER_ITEM_STYLE,
                toast.isClosing && TOASTER_ITEM_CLOSING_STYLE,
              )}
              key={toast.id}
              style={{ transform: `translateY(-${offsets[toast.id]}px)` }}
            >
              <div
                className={TOASTER_ITEM_CONTENT_STYLE}
                inert={toast.isClosing}
              >
                {toast.kind === TOAST_KINDS.FEEDBACK ? (
                  <FeedbackToast
                    message={toast.message}
                    role={TOASTER_ITEM_ROLE}
                    type={toast.type}
                  />
                ) : (
                  <Toast
                    action={resolveToastAction({
                      action: toast.action,
                      onClose: () => dismissToast({ id: toast.id }),
                    })}
                    iconKey={toast.iconKey}
                    message={toast.message}
                    role={TOASTER_ITEM_ROLE}
                    status={toast.status}
                    theme={toast.theme}
                    weight={toast.weight}
                    onDismiss={resolveToastDismiss({
                      onDismiss: toast.onDismiss,
                      onClose: () => dismissToast({ id: toast.id }),
                    })}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Portal>
  );
};

export default Toaster;
