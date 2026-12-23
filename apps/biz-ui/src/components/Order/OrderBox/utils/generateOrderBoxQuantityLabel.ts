import {
  ORDER_BOX_NO_ORDER_LABEL,
  ORDER_BOX_QUANTITY_UNITS,
} from '@/components/Order/OrderBox/constants';
import { GenerateOrderBoxQuantityLabelProps } from '@/components/Order/OrderBox/types';

export const generateOrderBoxQuantityLabel = ({
  boxCount,
  unitCount,
}: GenerateOrderBoxQuantityLabelProps) => {
  if (boxCount === null) return ORDER_BOX_NO_ORDER_LABEL;

  const { BOX, UNIT } = ORDER_BOX_QUANTITY_UNITS;

  if (boxCount === 0) return `${boxCount}${BOX}`;

  return `${boxCount}${BOX} (${unitCount}${UNIT})`;
};
