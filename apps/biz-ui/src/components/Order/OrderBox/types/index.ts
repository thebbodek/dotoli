import { HTMLAttributes } from 'react';

import { ORDER_BOX_CELL_STATES } from '@/components/Order/OrderBox/constants';

export type OrderBoxCellState =
  (typeof ORDER_BOX_CELL_STATES)[keyof typeof ORDER_BOX_CELL_STATES];

export interface OrderBoxQuantity {
  boxCount: number | null;
  unitCount: number;
}

export interface OrderBoxItem extends OrderBoxQuantity {
  packageName: string;
  previous?: OrderBoxQuantity;
}

export interface OrderBoxProps
  extends Pick<HTMLAttributes<HTMLElement>, 'className'> {
  items: OrderBoxItem[];
  emptyLabel?: string;
}

export interface OrderBoxListProps
  extends Pick<OrderBoxProps, 'items' | 'className'> {
  isMuted?: boolean;
}

export interface OrderBoxCellProps
  extends OrderBoxItem,
    Pick<OrderBoxListProps, 'isMuted'> {}

export interface OrderBoxQuantityChangeProps
  extends OrderBoxQuantity,
    Required<Pick<OrderBoxItem, 'previous'>> {}

export interface ResolveOrderBoxCellStateProps
  extends Pick<OrderBoxCellProps, 'boxCount' | 'previous' | 'isMuted'> {}

export interface GenerateOrderBoxQuantityLabelProps extends OrderBoxQuantity {}
