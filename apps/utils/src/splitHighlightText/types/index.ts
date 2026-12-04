export interface SplitHighlightTextParams {
  text: string;
  targetText: string;
}

export interface HighlightTextPart {
  text: string;
  isMatched: boolean;
}
