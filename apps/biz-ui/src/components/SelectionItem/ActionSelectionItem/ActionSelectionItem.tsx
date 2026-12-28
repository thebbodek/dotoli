import { ActionSelectionItemProps } from '@/components/SelectionItem/ActionSelectionItem/types';
import SelectionItemContent from '@/components/SelectionItem/shared/SelectionItemContent';
import { generateSelectionItemStyle } from '@/components/SelectionItem/shared/utils';

const ActionSelectionItem = ({
  label,
  isSelected,
  hasBorder,
  className,
  onClick,
  ref,
}: ActionSelectionItemProps) => {
  return (
    <button
      className={generateSelectionItemStyle({
        isSelected,
        hasBorder,
        className,
      })}
      aria-current={isSelected}
      ref={ref}
      type='button'
      onClick={onClick}
    >
      <SelectionItemContent isSelected={isSelected} label={label} />
    </button>
  );
};

export default ActionSelectionItem;
