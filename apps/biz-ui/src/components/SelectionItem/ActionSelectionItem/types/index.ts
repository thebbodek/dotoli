import { ButtonHTMLAttributes, RefAttributes } from 'react';

import {
  SelectionItemBorderOption,
  SelectionItemOption,
} from '@/components/SelectionItem/shared/types';

export interface ActionSelectionItemProps
  extends SelectionItemOption,
    SelectionItemBorderOption,
    Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>,
    Required<Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'>>,
    RefAttributes<HTMLButtonElement> {
  isSelected: boolean;
}
