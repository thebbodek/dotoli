import { splitHighlightText } from '@bbodek/utils';

import { HIGHLIGHT_TEXT_DEFAULT_COLOR } from '@/components/Typography/constants';
import { HighlightTextParams } from '@/components/Typography/types';
import Typography from '@/components/Typography/Typography';

export const highlightText = ({
  text,
  targetText,
  highlightOptions,
}: HighlightTextParams) => {
  const { color, className } = highlightOptions ?? {};

  return splitHighlightText({ text, targetText }).map((part, index) => {
    if (!part.isMatched) return part.text;

    return (
      <Typography
        className={className}
        color={highlightOptions ? color : HIGHLIGHT_TEXT_DEFAULT_COLOR}
        key={index}
      >
        {part.text}
      </Typography>
    );
  });
};
