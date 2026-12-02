import clsx from 'clsx';

import {
  INFO_FIELD_BASE_STYLE,
  INFO_FIELD_COLORS,
  INFO_FIELD_LABEL_STYLE,
  INFO_FIELD_LAYOUT_STYLES,
  INFO_FIELD_LAYOUTS,
  INFO_FIELD_SIZE_STYLES,
  INFO_FIELD_SIZES,
  INFO_FIELD_VALUE_STYLE,
} from '@/components/Info/InfoField/constants';
import { InfoFieldProps } from '@/components/Info/InfoField/types';
import { Typography } from '@/components/Typography';

const InfoField = ({
  label,
  value,
  layout = INFO_FIELD_LAYOUTS.HORIZONTAL,
  size = INFO_FIELD_SIZES.MD,
  labelWidth,
  className,
}: InfoFieldProps) => {
  const { CONTAINER, VALUE } = INFO_FIELD_LAYOUT_STYLES[layout];
  const {
    CONTAINER: SIZE_CONTAINER,
    LABEL_VARIANT,
    VALUE_VARIANT,
  } = INFO_FIELD_SIZE_STYLES[layout][size];

  return (
    <div
      className={clsx(
        className,
        INFO_FIELD_BASE_STYLE,
        CONTAINER,
        SIZE_CONTAINER,
      )}
    >
      <span className={INFO_FIELD_LABEL_STYLE} style={{ minWidth: labelWidth }}>
        <Typography color={INFO_FIELD_COLORS.LABEL} variant={LABEL_VARIANT}>
          {label}
        </Typography>
      </span>
      <Typography
        className={clsx(INFO_FIELD_VALUE_STYLE, VALUE)}
        color={INFO_FIELD_COLORS.VALUE}
        variant={VALUE_VARIANT}
      >
        {value}
      </Typography>
    </div>
  );
};

export default InfoField;
