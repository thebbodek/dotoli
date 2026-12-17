import { useEffect, useRef } from 'react';

import {
  ToastHeights,
  UseToastHeightsEffectProps,
} from '@/components/Toaster/types';

export const useToastHeightsEffect = ({
  stackRef,
  toasts,
  onMeasure,
}: UseToastHeightsEffectProps) => {
  const onMeasureRef = useRef(onMeasure);

  useEffect(() => {
    onMeasureRef.current = onMeasure;
  });

  useEffect(() => {
    const stack = stackRef.current;

    if (!stack) return;

    // 스택의 자식은 toasts 와 같은 순서로 렌더된다
    const items = Array.from(stack.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement,
    );

    // transform 을 무시하는 offsetHeight 로 재야 이동 중에도 값이 흔들리지 않는다
    const measure = () =>
      onMeasureRef.current(
        toasts.reduce<ToastHeights>((heights, { id }, index) => {
          heights[id] = items[index]?.offsetHeight ?? 0;

          return heights;
        }, {}),
      );

    const observer = new ResizeObserver(measure);

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [stackRef, toasts]);
};
