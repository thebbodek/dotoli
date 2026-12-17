import { useRef, useState } from 'react';

import { useToastHeightsEffect } from '@/components/Toaster/hooks/effects';
import { ToastHeights, UseToastHeightsProps } from '@/components/Toaster/types';

export const useToastHeights = ({ toasts }: UseToastHeightsProps) => {
  const stackRef = useRef<HTMLDivElement>(null);
  const [heights, setHeights] = useState<ToastHeights>({});

  useToastHeightsEffect({ stackRef, toasts, onMeasure: setHeights });

  return { stackRef, heights };
};
