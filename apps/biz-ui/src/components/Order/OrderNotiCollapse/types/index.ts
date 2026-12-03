import { ButtonHTMLAttributes, RefAttributes } from 'react';

import { ORDER_NOTI_COLLAPSE_THEMES } from '@/components/Order/OrderNotiCollapse/constants';
import { ColorVariants } from '@/variants';

export type OrderNotiCollapseTheme =
  (typeof ORDER_NOTI_COLLAPSE_THEMES)[keyof typeof ORDER_NOTI_COLLAPSE_THEMES];

export interface OrderNotiCollapseThemeStyles {
  CONTAINER: string;
  LABEL: ColorVariants;
}

export interface OrderNotiCollapseProps
  extends Pick<
      ButtonHTMLAttributes<HTMLButtonElement>,
      'className' | 'aria-controls'
    >,
    Required<Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'>>,
    RefAttributes<HTMLButtonElement> {
  label: string;
  theme: OrderNotiCollapseTheme;
  registeredAtLabel: string;
  registrant: string;
  isOpen: boolean;
}
