---
'@bbodek/internal-ui': patch
'@bbodek/utils': patch
---

DOTOLI-372 utils > internal-ui 의존 제거

- `toast`·`Toaster` 는 `@bbodek/internal-ui` 에서 import 한다
- `highlightText` 는 `@bbodek/internal-ui` 로 옮겼다. utils 에는 스타일 없는 `splitHighlightText` 만 남는다
- `clipboard` 는 더 이상 토스트를 띄우지 않는다. 필요하면 `onSuccess`·`onError` 로 넘긴다
