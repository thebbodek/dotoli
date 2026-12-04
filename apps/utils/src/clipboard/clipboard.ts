import { ClipboardParams } from '@/clipboard/types';

export const clipboard = async ({
  text,
  onSuccess,
  onError,
}: ClipboardParams) => {
  try {
    await navigator.clipboard.writeText(text);
    onSuccess?.();
  } catch {
    onError?.();
  }
};
