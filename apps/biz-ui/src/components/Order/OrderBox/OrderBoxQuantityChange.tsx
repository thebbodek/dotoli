import {
  ORDER_BOX_CHANGE_ARROW,
  ORDER_BOX_CHANGE_NEXT_COLOR,
  ORDER_BOX_CHANGE_SR_LABEL,
  ORDER_BOX_CHANGE_SR_LABEL_STYLE,
} from '@/components/Order/OrderBox/constants';
import { OrderBoxQuantityChangeProps } from '@/components/Order/OrderBox/types';
import { generateOrderBoxQuantityLabel } from '@/components/Order/OrderBox/utils';
import { Typography } from '@/components/Typography';
import { TYPOGRAPHY_VARIANTS } from '@/variants';

const OrderBoxQuantityChange = ({
  previous,
  boxCount,
  unitCount,
}: OrderBoxQuantityChangeProps) => {
  return (
    <>
      {generateOrderBoxQuantityLabel(previous)}{' '}
      <span aria-hidden>{ORDER_BOX_CHANGE_ARROW}</span>
      <span className={ORDER_BOX_CHANGE_SR_LABEL_STYLE}>
        {ORDER_BOX_CHANGE_SR_LABEL}
      </span>{' '}
      <Typography
        color={ORDER_BOX_CHANGE_NEXT_COLOR}
        variant={TYPOGRAPHY_VARIANTS.BODY_BOLD}
      >
        {generateOrderBoxQuantityLabel({ boxCount, unitCount })}
      </Typography>
    </>
  );
};

export default OrderBoxQuantityChange;
