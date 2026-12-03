import clsx from 'clsx';

import CheckboxBase from '@/components/Checkbox/CheckboxBase';
import CheckboxIcon from '@/components/Checkbox/CheckboxIcon';
import { LABEL_CHECKBOX_BASE_STYLE } from '@/components/LabelCheckbox/constants';
import { LabelCheckboxProps } from '@/components/LabelCheckbox/types';
import { TOUCH_TARGET_STYLE } from '@/components/shared/constants';
import { Typography } from '@/components/Typography';
import { COLOR_VARIANTS, TYPOGRAPHY_VARIANTS } from '@/variants';

const LabelCheckbox = ({ label, className, ...props }: LabelCheckboxProps) => {
  const { checked, disabled } = props;

  return (
    <CheckboxBase
      {...props}
      className={clsx(className, LABEL_CHECKBOX_BASE_STYLE, TOUCH_TARGET_STYLE)}
    >
      <CheckboxIcon checked={checked} disabled={disabled} />
      <Typography
        as='span'
        color={COLOR_VARIANTS.GRAY_700}
        variant={TYPOGRAPHY_VARIANTS.BODY_SEMIBOLD}
      >
        {label}
      </Typography>
    </CheckboxBase>
  );
};

export default LabelCheckbox;
