import {
  HighlightTextPart,
  SplitHighlightTextParams,
} from '@/splitHighlightText/types';

export const splitHighlightText = ({
  text,
  targetText,
}: SplitHighlightTextParams): HighlightTextPart[] => {
  if (text === '') return [];

  if (targetText === '') return [{ text, isMatched: false }];

  const escapedTarget = [...targetText]
    .map((char) => char.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('\\s*');
  const regex = new RegExp(`(${escapedTarget})`, 'gi');

  return text
    .split(regex)
    .map((part, index) => ({ text: part, isMatched: index % 2 === 1 }))
    .filter((part) => part.text !== '');
};
