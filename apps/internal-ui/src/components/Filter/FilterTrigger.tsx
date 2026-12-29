import clsx from 'clsx';
import { KeyboardEvent, MouseEvent } from 'react';

import { useFilterContext } from '@/components/Filter/context';
import { Flex } from '@/components/Flex';
import { Icon } from '@/components/Icon';
import { useSelectTriggerContext } from '@/components/Select/shared';
import { Typography } from '@/components/Typography';

const FilterTrigger = () => {
  const { toggleValues = [], selectValues = {} } = useFilterContext();
  const { ref, onToggle, disabled } = useSelectTriggerContext();
  const toggleValuesCount = toggleValues?.length ?? 0;
  const selectValuesCount =
    selectValues !== null
      ? Object.values(selectValues).filter((value) => value !== null).length
      : 0;
  const count = toggleValuesCount + selectValuesCount;
  const hasValue = count > 0;

  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    e.preventDefault();

    onToggle();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();

      onToggle();
    }
  };

  return (
    <div
      className={clsx(
        'rounded-in-8 flex h-8 w-full items-center justify-between gap-x-1 overflow-hidden border px-4 py-2',
        !disabled && 'bg-white',
        !disabled && !hasValue && 'border-in-gray-02',
        !disabled && hasValue && 'border-in-primary-05 text-in-primary-06',
        disabled &&
          'bg-in-gray-02 border-in-gray-04 text-in-gray-05 cursor-not-allowed',
      )}
      aria-disabled={disabled}
      ref={ref}
      role='button'
      tabIndex={disabled ? -1 : 0}
      onClick={onClick}
      onKeyDown={handleKeyDown}
    >
      <Flex align={{ items: 'center' }} gap={{ row: '4' }}>
        <Icon
          className={clsx(
            'text-[1rem]',
            hasValue || disabled ? 'text-inherit' : 'text-in-gray-06',
          )}
          iconKey='funnel-simple'
          weight='regular'
          aria-hidden
        />
        <Typography
          color={!hasValue && !disabled ? 'gray-07' : undefined}
          variant='body-14-m'
        >
          필터
        </Typography>
        {hasValue && (
          <dl
            className={clsx(
              'rounded-in-full in-flex-v-stack-center h-[1.125rem] w-[1.125rem] text-center',
              disabled ? 'bg-in-gray-03' : 'bg-in-primary-02',
            )}
          >
            <dt className='sr-only'>선택된 필터 옵션 갯수</dt>
            <dd className='text-in-body-12-b'>{count}</dd>
          </dl>
        )}
      </Flex>
    </div>
  );
};

export default FilterTrigger;
