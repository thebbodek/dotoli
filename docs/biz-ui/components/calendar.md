# Calendar 계열 구현 기록

`apps/biz-ui/src/components/Calendar` 구현 기록입니다. 공통 개발 규칙은 [`apps/biz-ui/CLAUDE.md`](../../../apps/biz-ui/CLAUDE.md)를 따르고, 여기에는 계열 고유 사실만 둡니다.

Figma: [CalendarDayButton 섹션](https://www.figma.com/design/IGi6n6Cz0bB54WWlhivIOH/-Design-system--BIZpartner?node-id=94-844&m=dev) (`94:844`). 한 섹션 안에 계열 4종이 함께 들어 있습니다.

| 프레임      | 이름                  | 노드       |
| ----------- | --------------------- | ---------- |
| 날짜 버튼   | `CalendarDayButton`   | `302:1168` (세트 `106:419`) |
| 날짜 상태 칸 | `CalendarDayStatus`  | 같은 세트 `106:419`의 `theme=dark` 심볼 8개(`1193:2613`~`1193:2636`) |
| 고정 캘린더 | `StickyCalendar`      | `302:1676` (세트 `673:3072`) |
| 캘린더 바텀시트 | `CalendarBottomSheet` | `302:1712` (심볼 `205:4587`) |
| 연도 바텀시트 | `DateBottomSheet`   | `302:1997` (세트 `687:2505`) |

사용 예시(디자이너 제공):

| 노드        | 무엇                                                         |
| ----------- | ------------------------------------------------------------ |
| `485:2344`  | 요일만 고른 줄(`CalendarDayButton` `dayOnly`). 월 · 수가 선택된 상태 |
| `485:1210`  | 요일 + 날짜 줄(`CalendarDayButton` `dayDate`)                 |
| `205:4115`  | 월 그리드 연속 스크롤(`dateOnly`)                             |
| `485:1818`  | 고정주문 변경 화면 — 단일 선택                                |
| `485:1516`  | 날짜 선택 바텀시트 — **범위 선택**(`start` · `middle` · `end`) |

## 구현 현황

| 컴포넌트            | 티켓       | 설명                                                        |
| ------------------- | ---------- | ----------------------------------------------------------- |
| `CalendarDayButton` | DOTOLI-271 | 계열의 잎. `type` 축을 `day` · `date` 유무로 파생. 48 × 48  |
| `StickyCalendar`    | DOTOLI-272 | 격자 위에 붙는 머리. 연도 이동 + 요일 헤더. `CalendarDayButton`을 **쓰지 않음** |
| `Calendar`          | DOTOLI-273 | 월 격자. `CalendarDayButton`을 깔고 **날짜 계산을 소유**. `dayjs` 도입 |
| `CalendarBottomSheet` | DOTOLI-274 | 위 셋을 [`BottomSheet`](./bottom-sheet.md) 안에 조립. **자체 시각이 없음** |
| `DateBottomSheet`   | DOTOLI-275 | 연 · 월 선택 시트. `Chip` 단일 선택 + **제어 전용** |
| `CalendarDayStatus` | DOTOLI-340 | 어두운 배경 위 표시 전용 날짜 칸. `status` 4종. **버튼이 아님** |

**계열 폴더 `components/Calendar/`를 DOTOLI-271이 열었고, 계열 공통 `Calendar/shared/`를 DOTOLI-273이 열었습니다.** **계열 5종이 이 티켓으로 끝났습니다.** DOTOLI-275는 [`CalendarDayButton`](#calendardaybutton)의 `aria-label` 누락도 함께 고쳤습니다 — 아래 「후속 수정」.

`Calendar/shared/`에는 **계열 안에서 두 번 이상 쓰이는 것만** 둡니다. 지금은 연도 2자리 표기(`formatCalendarYear` — `StickyCalendar`의 `26년`과 `Calendar`의 `26년 6월`이 함께 씁니다)와 날짜 포맷 · 요일 수 상수, 그리고 시작 요일 값(`CALENDAR_WEEK_START_DAYS`)과 그 인덱스 매핑입니다(DOTOLI-345, `Calendar` · `StickyCalendar`가 함께 씀). CLAUDE.md 「코드 규칙 1」의 표대로 `<Group>/shared/`라 **공개**입니다.

## 정책

섹션 안 주석 `524:11`이 **COM-009 휴일 판정 · 날짜 표기**를 정의합니다. **계열 전체에 걸립니다.**

> **`isHoliday` 판정** — 토요일 · 일요일 · 한국 법정 공휴일. **판정 데이터는 서버에서 제공한다. 앱이 자체 판정하지 않는다.**
> 의도 — 고정주문의 공휴일 자동 생성 제외 정책이 서버 판정을 전제로 하므로, 화면 표기도 동일 데이터를 사용해야 어긋나지 않는다.
>
> **`disabled` 판정** — 과거 날짜 · 주문 마감(사용일 D-2 영업일 18:00) 경과일 · 주문 중지 기간 · 1년(365일) 초과 미래
>
> **주차 표기** — 해당 월 1일이 속한 주를 1주차로 한다. 표기는 `N월 N주`

---

## CalendarDayButton

### Variant 축

| 축             | Figma 값                                        | 구현                              |
| -------------- | ----------------------------------------------- | --------------------------------- |
| `type`         | `dayOnly` · `dayDate` · `dateOnly`              | **`day` · `date` 유무로 흡수**    |
| `selectedType` | `none` · `selected` · `start` · `middle` · `end` | 그대로 prop                       |
| `disabled`     | `false` · `true`                                 | HTML 속성 그대로                  |
| `isHoliday`    | `false` · `true`                                 | 그대로 prop                       |
| `hasLabel`     | `false` · `true` (`dateOnly`만)                  | `label` 유무 (DOTOLI-373 · 374)    |
| `markedType`   | `none` · `start` · `middle` · `end` · `single` (`dateOnly`만) | 그대로 prop. 등록된 기간 막대 |

세트에 심볼이 **19개**뿐이라 4축의 전체 조합(3 × 5 × 2 × 2 = 60)이 다 그려져 있지 않습니다. 빠진 것은 아래 「그려지지 않은 조합」에 정리했습니다.

### 실측 스펙

| 항목   | 값                                                        |
| ------ | --------------------------------------------------------- |
| 크기   | 48 × 48 → `size-[48px]` (전 조합 동일)                     |
| 정렬   | `day` 있음: 세로 가운데. `dateOnly`: 위 정렬 + `pt-[6px]` (DOTOLI-374) |
| 두 줄 간격 | 요일 아래 **-2** → `mb-[-2px]` (`dayDate`에서만)        |
| 라벨 자리 | `caption-xs` 10. 기간 글자와 같은 줄(top 30, 높이 16)에 가운데 정렬 → `absolute inset-x-0 top-[30px] h-[16px] items-center justify-center`. `dateOnly`에 항상 둠 (DOTOLI-374, 줄 맞춤은 DOTOLI-379) |

#### 타이포 — 마지막 줄만 굵어집니다

| 조합           | 요일                | 날짜                |
| -------------- | ------------------- | ------------------- |
| `dayOnly`      | `body` (16 Medium)  | —                   |
| `dayDate`      | `label` (14 Medium) | `body` (16 Medium)  |
| `dateOnly`     | —                   | `body` (16 Medium)  |
| 선택됨          | `dayOnly`만 `body-bold` | `body-bold`     |

**`dayDate`에서 선택돼도 요일은 `label` Medium 그대로입니다** — 날짜만 Bold로 갑니다(`106:415`). 반면 `dayOnly`는 요일이 유일한 줄이라 그것이 Bold가 됩니다(`106:411`). 구현은 「**값 줄**(날짜, 없으면 요일)이 굵어진다」 한 규칙으로 둘을 함께 만족시킵니다.

#### 배경 · 모서리

| `selectedType` | 배경         | 모서리         | 비고                          |
| -------------- | ------------ | -------------- | ----------------------------- |
| `none`         | 없음         | `rounded-6`    |                               |
| `selected`     | `blue/500`   | `rounded-6`    |                               |
| `start`        | `blue/500`   | `rounded-l-6`  | 오른쪽은 각짐                 |
| `middle`       | `blue/100`   | **없음**       | 각져야 띠가 이어짐            |
| `end`          | `blue/500`   | `rounded-r-6`  | 왼쪽은 각짐                   |

`middle`이 유일하게 `rounded`를 안 받습니다. 연속된 `middle`이 끊기지 않는 하나의 띠로 보여야 하기 때문이고, 실제 조합은 사용 예시 `485:1516`에 있습니다.

#### 글자색

| 상태               | 색         | 조건                                        |
| ------------------ | ---------- | ------------------------------------------- |
| `default`          | `base/black` | 기본                                       |
| `holiday`          | `red/600`  | `isHoliday` · 미비활성                       |
| `disabled`         | `gray/400` | 비활성                                       |
| `disabledHoliday`  | `red/200`  | 비활성 + `isHoliday` — **`dateOnly`에서만**  |
| `selected`         | `base/white` | `selected` · `start` · `end`               |

바인딩된 hex가 전부 기존 토큰과 일치해 **신규 토큰이 없습니다** — `#101828` `black` · `#bd2222` `red-600` · `#aeb5c6` `gray-400` · `#f6aeae` `red-200` · `#3182f6` `blue-500` · `#ebf3ff` `blue-100` · `--radius-6`.

#### 날짜 라벨 (DOTOLI-373 · 374)

`dateOnly` 칸은 위 정렬에 paddingTop 6을 주고 숫자(23) 아래에 `labelSlot`(48×13)을 늘 둡니다. 숫자는 라벨 유무 · 선택 여부와 상관없이 y 6, 라벨은 y 29입니다. `hasLabel`은 슬롯 안 라벨 글자만 켜고 끕니다(12/16 개편, 코드 기준. Figma `106:419`는 paddingTop 12.5로 고쳐져 있어 6으로 맞춰야 함). 문구와 색은 중첩 컴포넌트 `CalendarDayLabel`(`1483:1064`)이 맡습니다.

| `CalendarDayLabel` theme | 색 | 누가 고르나 |
| ------------------------ | -- | ----------- |
| `default` · `holiday` · `disabled` · `disabledHoliday` · `inverse` | 숫자 색과 같음 | 버튼 변형이 상태에 맞춰 고름 |
| `primary`                | `blue/500` | 디자이너. 오늘 |
| `gray`                   | `gray/500` | 디자이너. 숫자보다 약한 안내(해지일 등) |

라벨 문구 토큰은 Figma 실측(Pretendard Medium 10 · 행간 10 · 자간 -1%)대로 `caption-xs`를 새로 만들었습니다.

#### 등록된 기간 막대 (`markedType`)

등록된 주문 중지 기간처럼 **이미 정해진 기간**을 선택과 따로 보여 주는 막대입니다. 선택(`selectedType`)과 다른 축이라 한 칸에 둘이 함께 올 수 있습니다. Figma 문서 프레임 `302:1168`의 `markedType` 예시 세 줄(`1517:2801` · `1520:2842` · 맞붙은 두 기간)이 기준입니다.

| 항목 | 값 |
| ---- | -- |
| 막대 | `gray/100`, 높이 16, 칸 아래에서 2 → 숫자 아래 y 30~46 |
| `start` | 왼쪽 여백 2 · 왼쪽 모서리 `radius-4` |
| `middle` | 칸 폭을 꽉 채움. 옆 칸 막대와 이어짐 |
| `end` | 오른쪽 여백 2 · 오른쪽 모서리 `radius-4` |
| `single` | 양쪽 여백 2 · 네 모서리 `radius-4` |
| 기간 글자 | `start` · `single`에만. `caption-xs` · `gray/600`, left 6 · top 30, 높이 16 안 세로 가운데. 칸 밖으로 넘쳐도 자르지 않음 |

맞붙은 두 기간은 `end` · `start` 여백이 더해져 막대 사이가 4 벌어지고, 뒤 기간 시작 칸에 글자가 다시 나옵니다.

#### 그려지지 않은 조합

| 빠진 것                            | 어떻게 했는가                                                     |
| ---------------------------------- | ----------------------------------------------------------------- |
| `dayOnly` · `dayDate` + 비활성 + 휴일 | 디자이너가 인스턴스 `485:2366`을 옆에 놓아 **`gray/400`**로 답했습니다(주석 `485:2365`). 그대로 따랐습니다 |
| `start` · `end` + 비활성            | 비활성 날짜는 범위의 끝점이 될 수 없어 도달하지 않습니다. `middle`은 비활성이 그려져 있습니다(`205:1713` · `205:2999`) |
| `start` · `middle` · `end` + `dayOnly` · `dayDate` | 범위 선택은 `dateOnly` 화면(`485:1516`)에만 있습니다. 타입으로 막지는 않았습니다 |

### 결정

- **`type` 축을 `day` · `date` 유무로 흡수했습니다.** 세 값이 「무엇을 렌더하는가」와 정확히 1:1이라 축이 하나입니다 — `type='dayDate'`인데 `date`가 없으면 성립하지 않고, `date`를 주고 `type`을 안 바꾸면 조용히 무시됩니다. [`ConfirmModal`](./confirm-modal.md)의 `btn` → `cancel`, [`BottomActionBar`](./bottom-action-bar.md)의 `actions` → `subAction` · `info`와 같은 기준입니다.

  **`day`·`date` 중 하나는 있어야 합니다.** 「하나 이상」을 유니온 타입으로 강제해 봤다가 **되돌렸습니다** — `Meta<CalendarDayButtonProps>`가 유니온이 되면서 Storybook `render`의 인자 추론이 깨졌습니다(`ArgsStoryFn`이 유니온으로 갈라짐). DS 소비자가 `<CalendarDayButton date={5} />`처럼 쓸 때는 문제가 없지만 **props 타입 위에 제네릭을 얹는 쪽이 전부 같은 마찰을 받습니다.** CLAUDE.md의 「`type`은 `interface`로 표현할 수 없을 때만」 기준에서 값이 안 나와 단일 `interface` + 문서 계약으로 갔습니다.

- **`CalendarDayButton`은 `isHoliday`를 계산하지 않습니다.** 이 컴포넌트는 `date` 숫자만 알고 연·월을 모르므로 요일조차 알 수 없습니다. 받은 `boolean`을 그대로 그립니다. `disabled`도 같습니다 — 마감 시각 · 주문 중지 기간은 DS가 알 수 없습니다. **토·일을 요일에서 판정하는 것은 연·월을 아는 [`Calendar`](#calendar)가 맡습니다**(DOTOLI-273 「결정」).

- **`disabled`가 `isHoliday`를 이기지만 `dateOnly`만 예외입니다.** `dateOnly` 비활성 휴일은 `red/200`이라 **빨강 계열을 유지**하고, `dayOnly` · `dayDate`는 `gray/400`으로 **빨강이 사라집니다.** 같은 축 조합인데 타입에 따라 규칙이 갈리는 것이라 아래 「디자인 확인 필요」에 올렸습니다. 자매 DS `@bbodek/internal-ui`는 `HOLIDAY_DISABLED`를 **타입 구분 없이 하나**로 갖고 있어 그쪽과도 갈립니다.

- **선택 상태는 `isHoliday`를 무시합니다.** 주석 3개(`485:2364` · `485:2370` · `485:2371`)가 「Selected / start / end 는 휴일 상관없이 동일하게 ui 노출」로 명시합니다. `middle`은 여기 포함되지 않아 휴일 색이 살아 있습니다(`205:1711`).

- **상태를 CSS variant가 아니라 JS로 풉니다.** `resolveCalendarDayButtonState`가 상태 키 하나를 돌려주고 `Record<State, ColorVariants>`에서 색을 고릅니다 — CLAUDE.md 「폼 컨트롤 공통 2」의 `resolveInputState` 선례이고, 4축이 겹치는 이 컴포넌트에서 특히 값이 큽니다.

- **`role='gridcell'`을 붙이지 않고 `aria-pressed`를 씁니다.** internal-ui `CalendarDay`는 `role='gridcell'` + `aria-selected`인데, **`gridcell`은 조상에 `role='grid'` · `row`가 있어야 성립합니다.** 이 버튼은 잎이고 격자를 만드는 것은 아직 없는 `CalendarBottomSheet`라, 보장할 수 없는 조상을 전제하는 대신 **버튼 단독으로 유효한 `aria-pressed`**를 씁니다. 격자 시맨틱은 계열의 다음 티켓이 자기 층에서 얹습니다.

  `middle`도 `aria-pressed=true`입니다 — 범위 안에 들어온 날이라 선택의 일부입니다.

- **히트 영역을 확장하지 않았습니다.** 48 × 48이라 WCAG 2.5.8(24 × 24)을 크게 넘고 Figma 주석도 없습니다 — CLAUDE.md 「히트 영역 확장」의 두 조건 어디에도 안 걸립니다.

- **`transition-colors`를 겁니다.** 선택 · 해제가 색으로만 바뀌므로 CLAUDE.md 「폼 컨트롤 공통 8」을 따랐습니다.

- **크기를 `size-[48px]`로 고정했습니다.** 380 폭에서 7열이면 `48 × 7 = 336`이라 좌우 20 여백(340)에 들어맞습니다. [`StickyCalendar`](#stickycalendar)의 요일 셀도 같은 48이라 열이 맞습니다.

- **오늘 표시를 별도 축이 아니라 날짜 라벨의 한 경우로 풀었습니다 (DOTOLI-373).** 처음에는 internal-ui `TODAY` 같은 `today` 축을 검토했는데, 주문 앱에 오늘 말고도 해지일 · 공휴일 이름처럼 날짜 아래 글자를 붙일 자리가 있어 라벨 하나로 묶었습니다. 오늘은 `label='오늘'` · `labelTheme='primary'`입니다. absolute나 translate 없이 세로 flex로 쌓습니다.

  **숫자는 라벨이 없어도 늘 올려 둡니다 (DOTOLI-374).** 네이버 캘린더 방식입니다. 라벨 없는 칸 · 라벨 없이 선택된 칸 · 라벨이 하나도 없는 달력도 숫자가 같은 높이에 있습니다. DOTOLI-373은 달력에 라벨이 있을 때만 숫자를 올려서, 라벨을 쓰는 달력과 안 쓰는 달력의 숫자 높이가 달랐습니다. 숫자를 가운데(12.5)에 고정하는 안도 해 봤는데, 라벨이 칸 아래 가장자리에 2.3만 남기고 붙어서 접었습니다(12/16 사용자 결정). `day`가 있는 칸은 라벨을 그리지 않으므로 가운데 정렬 그대로입니다.

  **라벨 색은 숫자 색을 따르고 `primary` · `gray`만 강조합니다.** 강조는 비활성 칸에서도 지킵니다. 오늘은 대부분 고를 수 없는 날이라 비활성인데, 시안이 회색 숫자 아래 파란 「오늘」입니다. 처음(DOTOLI-373)에는 비활성 칸에서 강조를 끄고 숫자의 비활성 색을 썼는데, 그 때문에 소비 앱 QA에서 「오늘」이 회색으로 나와 12/23 사용자 결정으로 바꿨습니다. 규칙은 `resolveCalendarDayLabelColor` 한 곳에 있습니다.

  **선택 칸은 라벨을 그리지 않습니다** (12/23 사용자 결정). `selectedType`이 `none`이 아니면(`selected` · `start` · `middle` · `end`) 라벨 글자를 숨기고 자리(13)만 둡니다. 예전에는 흰색으로 남겼습니다. 이 판정과 막대 판정은 `resolveCalendarDayLabel` 한 곳에 있습니다.

- **선택 배경이 기간 막대를 덮습니다** (12/23 사용자 결정, Figma `1517:2801`). 선택 배경이 48 칸을 통째로 칠하므로 선택 칸에서는 막대를 아예 그리지 않습니다. 기간 글자도 같이 숨깁니다. 기간 이름은 `aria-label`에 남습니다.

- **기간 시작 칸은 날짜 라벨 대신 기간 글자를 그립니다.** `start` · `single` 칸에 `markedLabel`이 있으면 「오늘」 같은 날짜 라벨은 숨깁니다. `middle` · `end` 칸은 막대 위에 날짜 라벨을 그대로 얹습니다(Figma 규칙 문구). 하루짜리 기간이 오늘이어도 「주문중지」가 보입니다.

- **비활성 칸에도 막대를 그립니다.** Figma에 `disabled=true` × `markedType` 변형이 있고, 종료일 수정 달력이 상한 밖의 다음 중지 기간을 이렇게 보여 줍니다. 숫자만 비활성 색이 되고 막대와 글자는 그대로입니다. 그래서 `Calendar`는 `disabledDates`와 상관없이 `markedRanges`를 계산합니다.

- **막대는 숫자 밑, 기간 글자는 옆 칸 위에 그립니다.** 버튼을 `relative isolate`로 두고 막대를 `-z-10`으로 깔아 숫자와 라벨이 막대 위에 옵니다. 칸마다 stacking context라 뒤 칸이 앞 칸 위에 그려지므로, 넘친 기간 글자가 오른쪽 칸 막대에 가리지 않게 글자가 있는 칸만 `z-[1]`로 올립니다.

- **기간 글자는 날짜 라벨과 같은 `caption-xs`를 씁니다.** Figma 기간 글자는 Medium 11 · 행간 16인데 텍스트 스타일이 연결돼 있지 않고, biz-ui 타이포 토큰에 11px가 없습니다. 토큰 밖 값은 쓰지 않기로 해서(12/23 결정) 날짜 라벨(오늘 · 공휴일)과 같은 `caption-xs` 10으로 맞췄습니다. 아래 「디자인 확인 필요」에 올렸습니다.

  **Figma `hasLabel`은 prop으로 열지 않고 `label` 유무로 파생합니다.** DOTOLI-373에서 연 `hasLabelSlot`(라벨 없이 자리만 비움)은 자리가 늘 있게 되면서 할 일이 없어져 DOTOLI-374에서 지웠습니다. 라벨은 `day`가 없는 칸(`dateOnly`)에서만 그립니다. Figma 라벨 심볼이 `dateOnly`에만 있습니다.

  **라벨 글자는 `aria-hidden`입니다.** 버튼의 `aria-label`이 자식 글자를 덮어쓰므로, 라벨 내용은 `aria-label`에 붙여서 전합니다(`Calendar`가 「2026년 12월 15일 오늘」로 조립). `CalendarDayButton`을 단독으로 쓰는 소비자도 같은 방식으로 `aria-label`에 라벨 문구를 넣어야 합니다.

- **비활성 칸의 탭은 `onDisabledClick`으로 받습니다 (DOTOLI-360).** 주문 앱이 고를 수 없는 날을 탭하면 사유 토스트를 띄우기로 했는데, 네이티브 `disabled`는 클릭 이벤트 자체를 막습니다. 비활성 색도 `disabled`에서만 나와 소비 앱이 스타일로 흉내 낼 수 없습니다. 그래서 `onDisabledClick`을 넘긴 경우에만 네이티브 `disabled`를 빼고 `aria-disabled="true"`로 그립니다. 이때 클릭은 `onDisabledClick`만 부르고 `onClick`은 부르지 않습니다. 색과 `cursor-not-allowed`는 그대로 `disabled` 기준입니다. 넘기지 않으면 예전처럼 네이티브 `disabled`라 기존 사용처는 바뀌지 않습니다. `LinkCtaButton` · `LinkIconButton`의 `aria-disabled` 선례를 따랐고, 비활성 칸에도 포커스가 가서 키보드 Enter로도 같은 콜백이 불립니다.

### API

| prop           | 필수 | 기본값     | 비고                                                    |
| -------------- | ---- | ---------- | ------------------------------------------------------- |
| `day`          | △    | —          | 요일 문자열. `date`와 **둘 중 하나는 필수**              |
| `date`         | △    | —          | 날짜 숫자. `day`와 함께 주면 두 줄(`dayDate`)            |
| `selectedType` |      | `'none'`   | `'none'` · `'selected'` · `'start'` · `'middle'` · `'end'` |
| `isHoliday`    |      | `false`    | **서버 판정 결과**를 그대로 받습니다 (COM-009)          |
| `disabled`     |      | `false`    | 마감 · 중지 기간 등. 판정은 소비 앱                      |
| `onClick`      |      | —          |                                                          |
| `onDisabledClick` |   | —          | 비활성 칸 탭. 넘기면 `aria-disabled`로 그림 (DOTOLI-360) |
| `label`        |      | —          | 숫자 아래 10px 라벨. `dateOnly`에서만 그림 (DOTOLI-373). 단독으로 쓸 때는 `aria-label`에도 라벨 문구를 넣음 |
| `labelTheme`   |      | `'default'` | `'default'`(숫자 색) · `'primary'` · `'gray'`. 비활성 칸에서도 강조. 선택 칸은 라벨을 그리지 않음 |
| `markedType`   |      | `'none'`   | `'none'` · `'start'` · `'middle'` · `'end'` · `'single'`. 등록된 기간 막대. `dateOnly`에서만 그림 |
| `markedLabel`  |      | —          | 막대 시작 칸(`start` · `single`)에 날짜 라벨 대신 그리는 글자. 단독으로 쓸 때는 `aria-label`에도 넣음 |
| `className`    |      | —          | 버튼에 적용                                              |

```tsx
// dayOnly — 요일 선택
<CalendarDayButton day='월' selectedType='selected' onClick={select} />

// dayDate — 요일 + 날짜
<CalendarDayButton day='화' date={30} onClick={select} />

// dateOnly — 월 그리드
<CalendarDayButton date={3} isHoliday onClick={select} />

// 범위 — start · middle · end를 붙여 놓으면 띠가 이어집니다
<CalendarDayButton date={13} selectedType='start' onClick={select} />
<CalendarDayButton date={14} selectedType='middle' onClick={select} />
<CalendarDayButton date={15} selectedType='end' onClick={select} />

// 날짜 라벨 — 오늘은 primary. 라벨 없는 칸도 숫자 높이가 같음
<CalendarDayButton
  aria-label='2026년 12월 15일 오늘'
  date={15}
  label='오늘'
  labelTheme='primary'
  onClick={select}
/>
<CalendarDayButton date={16} onClick={select} />
```

### 디자인 확인 필요

| 항목                        | 내용                                                                                                                        |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 비활성 + 휴일이 타입마다 다름 | `dateOnly`는 `red/200`(빨강 유지), `dayOnly`·`dayDate`는 `gray/400`(빨강 사라짐)입니다. 의도인지 — internal-ui는 하나로 묶여 있습니다 |
| 선택 상태의 비활성          | `selected` · `start` · `end`에 비활성 심볼이 없습니다. 도달할 수 없는 조합이 맞는지                                            |
| `dayOnly`·`dayDate`의 범위  | `start` · `middle` · `end` 심볼이 `dateOnly`에만 있습니다. 요일 범위 선택이 생길 수 있는지                                     |
| 상호작용                    | `hover` · `pressed` 정의가 없습니다. 터치 타깃이라 `pressed`가 주력인데 눌린 피드백이 없습니다                                  |
| 포커스 링                   | 정의가 없습니다 — 계열 전체가 같은 상태입니다 (CLAUDE.md 「폼 컨트롤 공통 7」)                                                  |
| 긴 라벨                      | 라벨을 줄바꿈 없이 그려서 4글자가 넘으면 48 칸 밖으로 넘칩니다. 최대 글자 수나 말줄임 규칙이 있는지 (DOTOLI-373) |
| 기간 글자 크기 | Figma는 11(스타일 미연결)인데 코드는 토큰 `caption-xs` 10으로 그렸습니다(12/23). Figma 기간 글자를 `caption-xs`로 고칠지 |
| 기간이 주 · 달을 넘을 때 | 토요일에서 일요일로 넘어가면 다음 주 첫 칸이 `middle`이라 왼쪽 모서리와 글자가 없고, 다음 달 부분에도 글자가 없습니다. Figma가 이 경우를 정하지 않았습니다 |
| 비활성 칸의 기간 글자 색 | 비활성이어도 `gray/600` 그대로입니다(Figma 변형 기준). 숫자만 흐려지는 게 맞는지 |
| 긴 기간 글자 옆의 선택 칸 | 기간 글자가 두 칸을 넘을 만큼 길면 오른쪽 선택 배경 위로 회색 글자가 올라갑니다. 「주문중지」 4자는 한 칸 안에 들어가 지금 소비처에서는 생기지 않습니다 |
| 비활성 공휴일 칸의 막대 | Figma에 변형이 없습니다. 숫자는 `red/200`, 막대는 다른 칸과 같게 그립니다 |

### Storybook

`apps/storybook/src/stories/biz-ui/CalendarDayButton.stories.tsx`, `meta.title`은 `core/biz-ui/CalendarDayButton`.

| 스토리    | 보는 것                                                                 |
| --------- | ----------------------------------------------------------------------- |
| `Default` | 컨트롤로 4축을 직접 조합                                                 |
| `Types`   | `day` · `date` 유무가 만드는 세 모양 × (`none` · `selected`)             |
| `States`  | `selectedType` 5행 × (비활성 · 휴일) 4열. **비활성 + 휴일이 타입마다 갈리는 자리** |
| `Range`   | 7일을 붙여 놓고 **`start`~`end` 띠가 끊기지 않는지** — `middle`만 각진 이유 |
| `DisabledClick` | 같은 비활성 칸에 `onDisabledClick` 유무만 바꿔, 색은 같고 탭만 받는지 |
| `Label`   | `labelTheme` 3행 × 상태 6열. **비활성 칸도 강조색을 지키고, 선택 칸은 라벨이 없는지**. 마지막 줄은 라벨 있는 칸 · 없는 칸 · 요일 칸을 붙여 숫자 높이 비교 |
| `Marked`  | Figma `markedType` 예시 세 줄 + 비활성 칸 막대 + 긴 기간 글자. **선택 배경이 막대를 덮는지, 넘친 글자가 옆 칸 막대에 가리지 않는지** |

---

## CalendarDayStatus

주문 메인 상단 상태 카드의 7칸입니다(소비 앱 BP-124 주간 · BP-125 고정). 정책 「주문(new)」 2-1 「날짜 칸 규칙」이 「확인용 표시만 한다, 눌러도 동작하지 않고 버튼처럼 보이지 않게 그린다」(11/12)로 정해 두었습니다. 앱 시안은 Figma 「주문 메인 리뉴얼 테스트」 `47:438`(주문 메인 · 정책 반영 시안)입니다.

### Variant 축

| 축 | Figma | 구현 |
| --- | --- | --- |
| `theme` | `light`(기존) · `dark` | **prop 없음.** 이 컴포넌트는 dark 전용 |
| `status` | `default` · `done` · `urgent` · `empty` · `unavailable` | `done` · `urgent` · `empty` · `unavailable` 4종 (`default`는 `CalendarDayButton`) |
| `type` | `dayOnly` · `dayDate` | `CalendarDayButton`처럼 `date` 유무로 흡수. `day`는 필수 |

dark 심볼은 `dayOnly` · `dayDate` × 4상태 8개뿐입니다. `dateOnly` · `selectedType` · `isHoliday` · `disabled`와 겹치는 심볼은 없습니다.

### 실측 스펙

| `status` | 배경 | 테두리 | 글자 | 그 밖 |
| --- | --- | --- | --- | --- |
| `done` | `base/white` | 없음 | `blue/700` | 오른쪽 위 체크 배지 |
| `urgent` | 흰색 16% → `bg-white/16` | `yellow/200` 1.5 실선 → `inset-ring-[1.5px]` | `yellow/200` | |
| `empty` | 없음 | 흰색 1.5 점선 → `border-[1.5px] border-dashed` | `blue/100` | |
| `unavailable` | 없음 | 없음 | `base/white` | |

| 항목 | 값 |
| --- | --- |
| 높이 | 48 → `h-[48px]` |
| 폭 | 고정 없음. 시안의 7칸 줄은 340 폭에 gap 4라 칸이 45.14 |
| 모서리 | `10` → `rounded-10` (`CalendarDayButton`은 6) |
| 타이포 | `dayOnly` 요일 `body`, `dayDate` 요일 `label` + 날짜 `body`, 요일 아래 -2. `CalendarDayButton`의 `none`과 같음 |
| 체크 배지 | 12 원, `blue/600` + 흰 테두리 1(`inset-ring`), top -4 · right -3. 글리프 `check` bold 7 흰색 |

- **`urgent` 배경은 변수로 잡히지 않아 픽셀로 쟀습니다.** 변수 목록에는 `yellow/200` 하나뿐이고 코드젠은 배경까지 노랑으로 내놓습니다. 심볼 스크린샷의 칸 안 픽셀 `(61, 88, 128)`을 바깥 판 `(24, 56, 104)`과 비교하면 흰색 알파가 R · G · B 모두 0.16으로 맞습니다. 노랑으로 풀면 세 채널이 0.17 · 0.21 · 0.83으로 갈려 성립하지 않습니다.
- **체크 글리프 굵기는 path 두께로 판정했습니다.** 7px 에셋의 획 두께 0.656을 Phosphor 256 격자로 바꾸면 24라 `bold`입니다(regular는 16).
- `empty` · `unavailable`에는 숨은 배경이 없습니다. 칸 안 픽셀이 바깥 판과 같습니다.

Storybook 실측(`WeeklyOrder`, 340 폭 7칸)은 칸 45.14 × 48, 글자 14/500 · 16/500, 요일 top 3.25 · 날짜 top 21.55로 Figma와 같습니다.

### 결정

- **`CalendarDayButton`을 넓히지 않고 컴포넌트를 따로 만들었습니다.** Figma는 같은 세트의 `theme=dark` 축으로 그렸지만, 정책상 누를 수 없는 표시라 `<button>`이 아닙니다. 버튼 안에서 요소를 바꾸면 dark에서 `onClick` · `disabled` · `selectedType` · `isHoliday`가 전부 의미를 잃습니다. 막으려면 유니온이 필요한데, 이 컴포넌트는 유니온이 Storybook `render` 추론을 깨서 되돌린 기록이 있습니다(위 「결정」). 「요소가 다르면 컴포넌트를 하나 더 만든다」는 `LinkCtaButton` 선례(button.md 「Link 계열」)와 같은 판단입니다. **Figma 심볼명을 따르는 원칙의 예외**라 이름은 Figma에 없습니다.
- **`disabled`로 표시 전용을 흉내 내는 방안도 검토했고 버렸습니다.** `<input>`이 `readOnly`와 `disabled`를 나누는 것은 둘이 다른 뜻이기 때문입니다(`readOnly`는 값을 보여 주고 포커스 · 복사가 되고, `disabled`는 지금 못 쓴다는 뜻). `<button>`에는 `readOnly`가 없고, `disabled` 버튼은 스크린 리더가 「버튼, 사용할 수 없음」으로 일곱 번 읽습니다. 「입력함」 칸이 「못 누르는 버튼」으로 들리는 셈입니다. 이 컴포넌트의 `disabled`는 이미 COM-009 「비활성 날짜」(과거 · 마감 경과 · 중지 기간)라는 뜻과 `gray/400` 시각을 갖고 있어 겹치기도 합니다.
- **폭을 고정하지 않습니다.** 시안이 칸을 45.14로 줄여 써서 48 고정이면 7칸이 340에 안 들어갑니다. 루트가 블록 수준 flex라 부모 grid 칸(`grid-cols-7 gap-1`)을 채우고, 높이만 48로 고정합니다. 7칸을 묶는 줄은 소비 앱이 만듭니다.
- **목록 구조와 목록 이름도 소비 앱 몫이 됐습니다.** `OrderWeekStatus`는 7칸 전체를 그려서 `<ul role='list'>`와 목록 이름(`aria-label`)을 컴포넌트 안에서 챙겼습니다(order.md 「OrderWeekStatus」). 칸 하나짜리로 바뀌면서 그 일이 소비 앱으로 넘어왔고, 이유도 그대로입니다. preflight의 `list-style: none` 때문에 WebKit이 목록을 VoiceOver에 넘기지 않을 수 있어 `role='list'`를 명시하고, `jsx-a11y/no-redundant-roles`는 그 줄만 끕니다. 아래 「API」 예시가 그 형태입니다.
- **점선은 CSS `border-dashed`입니다.** `OrderWeekStatus`는 둥근 점선을 SVG로 그렸는데(order.md 「OrderWeekStatus」), 여기는 폭이 부모에 따라 달라 둘레를 미리 계산할 수 없습니다. 원과 달리 직선 네 변이라 이음매에서 점선이 뭉치는 문제도 한 곳에 몰리지 않습니다. 칸 크기가 부모와 높이로 정해져 `border`가 박스를 키우지 않으므로 「테두리는 `inset-ring`」 규칙과 부딪치지 않습니다. 실선(`urgent`)은 규칙대로 `inset-ring`입니다.
- **스크린 리더 문장은 DS가 조립하고 상태 문구는 소비 앱이 넘깁니다(`statusLabel` 필수).** 보이는 글자에는 `aria-hidden`을 걸고 `sr-only` 문장 하나(「17일 화요일 비어 있음, 오늘 마감」)를 둡니다. `OrderWeekStatus`와 같은 방식이고, 「일」 · 「요일」은 DS가 붙입니다.

  문구를 DS가 정하지 못하는 이유는 시각 상태와 정책 상태가 1:1이 아니어서입니다. 앱 시안 7칸을 화면별로 뽑아 정책 2-1의 다섯 상태와 맞춰 보면 이렇습니다.

  | 시각 `status` | 정책 상태 | 시안 근거 |
  | --- | --- | --- |
  | `done` | 입력함 | MW1 · MF1 등 |
  | `empty` | 비어 있음(마감 전) | MW1 금~일 |
  | `urgent` | 비어 있음 중 오늘 마감 | MW2 화(「17일(화) 주문은 오늘 18시에 마감돼요」) · MW5 수 · MF5 목 |
  | `unavailable` | **주문마감 · 주문 없음 · 중지됨 셋** | MW2 월(마감 지남) · MW3 · MF1 토일(0 저장) · MS1 월~수(중지) |

  `unavailable` 한 모양이 정책 상태 셋을 함께 그리므로 상태 키만으로는 문구를 고를 수 없습니다. 소비 앱은 서버 상태에서 칸 모양과 문구를 함께 만듭니다.
- **배지 위치는 칸 밖으로 나갑니다(top -4 · right -3).** 부모가 `overflow: hidden`이면 잘립니다.
- **`OrderWeekStatus`를 대체합니다.** 같은 자리의 디자인이 이것으로 바뀌어 11/19에는 남겨 뒀고, DOTOLI-348에서 지웠습니다.

### API

| prop | 필수 | 기본값 | 비고 |
| --- | --- | --- | --- |
| `day` | ✅ | — | 요일 문자열(`'화'`) |
| `date` | | — | 날짜 숫자. 주면 두 줄(`dayDate`) |
| `status` | ✅ | — | `'done'` · `'urgent'` · `'empty'` · `'unavailable'` |
| `statusLabel` | ✅ | — | 스크린 리더 문장 끝 상태 문구(정책 용어) |
| `className` | | — | 루트에 적용 |

```tsx
return (
  // eslint-disable-next-line jsx-a11y/no-redundant-roles
  <ul aria-label={weekLabel} className='grid grid-cols-7 gap-1' role='list'>
    {days.map(({ date, day, status, statusLabel }) => (
      <li key={day}>
        <CalendarDayStatus date={date} day={day} status={status} statusLabel={statusLabel} />
      </li>
    ))}
  </ul>
);
```

`weekLabel`은 「16일부터 22일까지 주문 현황」 같은 목록 이름입니다.

### 디자인 확인 필요

| 항목 | 내용 |
| --- | --- |
| `urgent` 배경 | 흰색 16%가 변수 없이 들어가 있습니다. 토큰으로 잡을지 |
| 점선 모양 | CSS `border-dashed`라 안드로이드 · iOS WebView에서 점선 길이가 다를 수 있습니다. 기기 확인 필요 |
| 소비 앱 문서와 다른 값 | `done` 글자는 `blue/700` 하나(`blue/500` 없음), `empty` 글자는 흰색이 아니라 `blue/100` |
| `unavailable` 한 모양 | 주문마감 · 주문 없음 · 중지됨이 같은 모양입니다. 시각으로 구분하지 않는 게 의도인지(이전 정책 표시는 셋이 달랐음) |

### Storybook

`apps/storybook/src/stories/biz-ui/CalendarDayStatus.stories.tsx`, `meta.title`은 `core/biz-ui/CalendarDayStatus`. 어두운 판(`bg-blue-700`) 위에 깝니다.

| 스토리 | 보는 것 |
| --- | --- |
| `Default` | 컨트롤 패널. 칸 하나를 48 폭에 |
| `Statuses` | `dayOnly` · `dayDate` × 4상태. Figma 세트의 dark 8칸과 같은 배치 |
| `WeeklyOrder` | 340 폭 7칸. 앱 시안 MW2(마감 지남)와 같은 데이터 |
| `FixedOrder` | 요일만 7칸. 앱 시안 MF1 |

---

## StickyCalendar

**이름과 달리 캘린더 격자가 아니라 격자 위에 붙는 머리입니다.** 연도 이동 줄과 요일 헤더 줄로만 이루어져 있고 **`CalendarDayButton`을 쓰지 않습니다.** 날짜 격자는 `CalendarBottomSheet` 쪽이 만듭니다.

### Variant 축

| 축              | Figma 값             | 구현                                |
| --------------- | -------------------- | ----------------------------------- |
| `useDateSelect` | `true`(기본) · `false` | **`dateSelectOption` 유무로 흡수** |
| `useWeekday`    | `true`(기본) · `false` | 그대로 prop                        |

심볼이 **3개**입니다 — 둘 다 `false`인 조합은 그려져 있지 않습니다(빈 바가 됨).

| 심볼        | 조합                                | 높이 |
| ----------- | ----------------------------------- | ---- |
| `673:3071`  | `useDateSelect` · `useWeekday`      | 82   |
| `693:3198`  | `useDateSelect`만                    | 54   |
| `693:3136`  | `useWeekday`만                       | 36   |

### 실측 스펙

| 항목      | 값                                                                    |
| --------- | --------------------------------------------------------------------- |
| 바        | `w-full` · `bg-white` · `px-[20px] pt-[6px] pb-[10px]` · `gap-[8px]`  |
| 위치      | 주석 `337:3561` 「\*영역 내 상단에 Sticky」 → `sticky top-0 z-10`      |
| 연도 줄   | `w-full` · `justify-between` · `px-[10px] py-[6px]`                    |
| 요일 줄   | 셀 `w-[48px]` 7개 · **gap 없음**                                       |
| 요일 글자 | `label-bold` · 일 · 토 `red/400` · 월~금 `gray/600`                    |

**높이를 고정하지 않습니다.** 세 심볼의 82 · 54 · 36이 전부 자연 높이로 설명됩니다 — `6 + 38.1 + 8 + 20.3 + 10 = 82.4`, `6 + 38.1 + 10 = 54.1`, `6 + 20.3 + 10 = 36.3`.

요일 셀이 **48**이라 [`CalendarDayButton`](#calendardaybutton)과 열 폭이 같습니다. `48 × 7 = 336`이 좌우 20 여백(340)에 들어갑니다.

#### 세 버튼이 전부 `CtaButton` `variant='text'` `theme='gray'`입니다

| 버튼   | Figma                                                | `CtaButton`                          |
| ------ | ---------------------------------------------------- | ------------------------------------ |
| 작년   | `rounded 6` · 14 Bold `gray/800` · gap 2 · caret 14 왼쪽   | `size='sm'` `iconPosition='left'`   |
| `26년` | `rounded 8` · 18 Bold `gray/800` · gap 4 · caret 18 오른쪽 | `size='lg'` `iconPosition='right'`  |
| 내년   | `rounded 6` · 14 Bold `gray/800` · gap 2 · caret 14 오른쪽 | `size='sm'` `iconPosition='right'`  |

`CTA_BUTTON_TEXT_SIZE_STYLES`의 `sm`(`rounded-6` · `label-bold`) · `lg`(`rounded-8` · `heading-5`)와 **네 값이 전부 맞습니다.** gap도 `CTA_BUTTON_GAP_STYLES.text`의 `sm`=`gap-0.5`(2) · `lg`=`gap-1`(4)와 일치합니다.

**아이콘 크기를 지정하지 않았는데 14 · 18이 맞습니다.** `ButtonIcon`이 Phosphor 아이콘 폰트라 글리프가 `font-size`를 따르고, 버튼이 이미 사이즈별 타이포 토큰(14 · 18)을 물고 있어서입니다.

**세 캐럿의 웨이트는 같지 않습니다** (DOTOLI-316). Figma export path를 `@phosphor-icons/core` 원본과 좌표 대조했습니다.

| 캐럿                    | 256 환산 좌표                              | 판정   | 근거                              |
| ----------------------- | ------------------------------------------ | ------ | --------------------------------- |
| 작년 `CaretLeft` 14      | 첫 점 `168.49,199.51` · 안쪽 꼭지 `97,128`  | `bold` | `regular`는 꼭지가 `91.31`. `fill`은 안쪽 꼭지가 없음(`M168,48V208`) |
| `26년` `CaretDown` 18    | 윗변 `H208`(y=88) · 꼭지 `128,184.01`       | `fill` | 닫힌 삼각형. 셰브론에는 윗변이 없음 |
| 내년 `CaretRight` 14     | 첫 점 `184.49,136.49` · 안쪽 꼭지 `159,128` | `bold` | `regular`는 꼭지가 `164.69`. `fill`은 안쪽 꼭지가 없음 |

좌우 둘은 `Icon` 기본값과 같아 상수로 뽑지 않고 연도만 `STICKY_CALENDAR_YEAR_ICON_WEIGHT`로 명시했습니다. 「근거가 있는 값만 상수로」는 [navigation-list-item.md](./navigation-list-item.md) 「캐럿 웨이트는 `bold`입니다」와 같은 기준입니다. **처음에는 연도 캐럿도 기본값 `bold`로 나갔습니다** — 판정 방법과 빠지기 쉬운 함정은 [header-bar.md](./header-bar.md) 「아이콘 웨이트」에 있습니다.

`variant='text'`는 높이 · 좌우 패딩이 없고 `TOUCH_TARGET_STYLE`(6px)이 자동으로 붙습니다 — 작년 · 내년이 확장 후 약 56 × 32로 WCAG 2.5.8을 넘습니다. `justify-between` 줄이라 이웃과 겹칠 여지도 없습니다.

### 결정

- **`useDateSelect` 축을 `dateSelectOption` 유무로 흡수했습니다.** 연도 값과 핸들러 3개가 축과 항상 같이 움직입니다 — [`HeaderBar`](./header-bar.md)의 `progressOption`이 정확히 같은 모양이고, 그쪽도 `{isNavigation && !!progressOption && <HeaderBarProgress {...progressOption} />}`로 씁니다.

- **`useWeekday`는 흡수하지 않았습니다.** **딸린 데이터가 없어서** 흡수할 대상이 없습니다 — 요일 7개는 고정 상수이고 순서만 `weekStartDay`가 정합니다. 이름은 Figma 축 그대로이고 CLAUDE.md의 「`use`(기능 on/off)」 규칙과도 맞습니다. 같은 컴포넌트에서 한 축은 흡수하고 한 축은 prop으로 두는 것이 비대칭으로 보이지만, **기준은 「값이 함께 움직이는가」 하나**라 갈리는 게 맞습니다.

- **`shrink-0`이 `sticky`와 한 짝입니다.** 붙는 자리가 **컬럼 flex 스크롤 컨테이너**인데(`scroll-y flex-v-stack`, [`BottomSheet`](./bottom-sheet.md)의 바디가 정확히 그 모양입니다) 콘텐츠가 컨테이너 높이를 넘기는 순간 flex가 자식들을 줄입니다. 기본값 `flex-shrink: 1`이면 **바가 82 → 16으로 찌그러진 채 상단에 붙어 있어** 붙긴 붙었는데 아무것도 안 보입니다. `position`을 고쳐도 안 풀리고 `shrink-0`이라야 풀립니다 — [`IconCircle`](./icon-circle.md)이 같은 이유로 `shrink-0`을 단 선례이고, 거기와 달리 **여기는 스크롤이 생겨야만 드러나서** 한 달치 격자만 깐 스토리에서는 보이지 않았습니다.

- **`sticky top-0`에 `z-10`을 함께 겁니다.** [`BottomActionBar`](./bottom-action-bar.md)의 `floating`은 스크롤 영역의 **마지막** 자식이라 쌓임 순서로 이미 위였는데, 이쪽은 **첫 자식**이라 뒤따르는 날짜 격자가 그냥 덮습니다. `position: sticky`만으로는 stacking context가 생기지 않아 `z-index`가 필요합니다.

- **연도를 2자리로 줄여 표기합니다.** Figma가 `26년`이고 `formatStickyCalendarYear`가 `year % 100`을 2자리로 채웁니다. **소비자가 완성된 문자열을 넘기게 하지 않았습니다** — 연도는 `onPrevYear` · `onNextYear`로 이 컴포넌트가 움직이는 값이라 표기까지 여기서 책임지는 것이 맞습니다.

- **요일 글자색이 `red/400`이라 휴일색과 다릅니다.** `CalendarDayButton`의 휴일은 `red/600`인데 여기 일 · 토는 `red/400`으로 한 단계 옅습니다. 헤더는 「이 열이 주말」이라는 표시일 뿐 실제 휴일 판정(COM-009)과 무관해서로 보이지만, 값이 갈리는 지점이라 「디자인 확인 필요」에 올렸습니다.

- **연도 이동 한계는 `isPrevYearDisabled` · `isNextYearDisabled`로 소비자가 넘깁니다** (DOTOLI-275에서 추가). COM-009가 「1년(365일) 초과 미래」를 비활성으로 규정하는데 **DS는 그 기준일을 모릅니다** — `options`를 소비자가 만드는 것과 같은 이유입니다.

  **비활성 시각은 `CtaButton`이 이미 갖고 있어 새로 그리지 않았습니다.** 작년 · 내년은 처음부터 `CtaButton` `variant='text'` + 캐럿 아이콘이라 `disabled`를 통과시키기만 하면 됩니다. Figma에 비활성 심볼이 없던 항목인데, **버튼이 DS 컴포넌트라 그 컴포넌트의 상태를 쓰는 것으로 정리했습니다.** `onYearClick`(연도 표기)에는 두지 않았습니다 — 연도 시트를 여는 버튼이라 한계와 무관합니다. `StickyCalendar.stories`의 `YearLimit`가 세 조합을 보여 줍니다.

  이름에 `is` 접두어를 붙인 것은 **한 옵션 객체 안에 비활성이 둘**이라 `disabled` 하나로 구분되지 않아서입니다. HTML 기본 속성을 그대로 쓰는 자리가 아니므로 CLAUDE.md의 「`is`(상태)」를 따랐고, 이웃한 `onPrevYear` · `onNextYear`와 대상이 맞아떨어집니다.

- **`gap`을 조건 없이 겁니다.** 줄이 하나면 gap이 렌더에 드러나지 않습니다 — `ConfirmModal` · `BottomActionBar`와 같은 판단입니다. Figma codegen은 조합마다 gap을 껐다 켜지만 결과가 같습니다.

- **요일 줄에 표 시맨틱을 넣지 않았습니다.** `<th scope='col'>`이 맞으려면 날짜 격자까지 한 `<table>` 안에 있어야 하는데 **격자를 만드는 것은 이 컴포넌트가 아닙니다.** `CalendarDayButton`에서 `role='gridcell'`을 미룬 것과 같은 이유이고, 둘을 함께 감싸는 `CalendarBottomSheet` 티켓이 판단할 자리입니다.

- **요일 헤더 순서는 `weekStartDay`로 돌립니다** (DOTOLI-345). `STICKY_CALENDAR_WEEKDAYS`는 일~토 순서 그대로 두고 `rotateStickyCalendarWeekdays`가 시작 인덱스만큼 잘라 이어 붙입니다. 색이 라벨 객체에 붙어 있어서 월요일 시작이면 「월 … 토 일」이 되고 토 · 일의 `red/400`이 자리를 따라갑니다. 값 설명은 [`Calendar`](#calendar) 「결정」에 있습니다.

- **폴더는 계열 안입니다.** `components/Calendar/StickyCalendar/`. 연도 줄은 서브 컴포넌트(`StickyCalendarDateSelect`)로 갈랐습니다 — `HeaderBar`가 `HeaderBarProgress` · `HeaderBarHomeTitle`로 가른 것과 같은 층입니다.

### API

| prop               | 필수 | 기본값 | 비고                                                     |
| ------------------ | ---- | ------ | -------------------------------------------------------- |
| `dateSelectOption` |      | —      | `{ year, onPrevYear, onNextYear, onYearClick }` + 선택 `isPrevYearDisabled` · `isNextYearDisabled`. 주면 연도 줄이 생김 |
| `useWeekday`       |      | `true` | 요일 헤더 줄                                              |
| `weekStartDay`     |      | `'sunday'` | 요일 헤더 시작 요일. `CALENDAR_WEEK_START_DAYS`          |
| `className`        |      | —      | 바에 적용                                                 |

```tsx
// 연도 이동 + 요일 헤더
<StickyCalendar
  dateSelectOption={{ year, onPrevYear, onNextYear, onYearClick: openYearSheet }}
  useWeekday
/>

// 요일 헤더만 — 연도가 필요 없는 화면
<StickyCalendar useWeekday />

// 스크롤 영역의 첫 자식으로 두면 상단에 붙습니다
<div className='scroll-y'>
  <StickyCalendar dateSelectOption={dateSelectOption} useWeekday />
  <MonthGrid />
</div>
```

### 디자인 확인 필요

| 항목             | 내용                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------ |
| 요일색 ↔ 휴일색  | 헤더 일 · 토는 `red/400`, `CalendarDayButton`의 휴일은 `red/600`입니다. 한 단계 차이가 의도인지                |
| 둘 다 `false`    | 심볼이 없습니다. 구현은 빈 바(높이 16)가 렌더됩니다 — 막아야 하는지                                            |
| 연도 표기 자릿수 | `26년`이라 2자리로 줄였습니다. 2100년이 `00년`이 되는데 서비스 수명상 무시해도 되는지                          |
| 상호작용         | `hover` · `pressed`는 `CtaButton`이 갖고 있고, 바 자체의 그림자 · 경계는 정의가 없습니다 (스크롤 시 격자와 맞닿음) |

### Storybook

`apps/storybook/src/stories/biz-ui/StickyCalendar.stories.tsx`, `meta.title`은 `core/biz-ui/StickyCalendar`.

| 스토리         | 보는 것                                                              |
| -------------- | -------------------------------------------------------------------- |
| `Default`      | 컨트롤로 `useWeekday` · `weekStartDay`를 바꾼다. 작년 · 내년이 실제로 연도를 바꾼다  |
| `Combinations` | 그려져 있는 세 조합                                                   |
| `YearLimit`    | `isPrevYearDisabled` · `isNextYearDisabled` · 둘 다 — `CtaButton`의 비활성 시각 |
| `Sticky`       | 밑에 **실제 `Calendar`를 3개월치** 깔고 **바가 상단에 붙어 있는지** — `sticky` · `z-10` · `shrink-0`이 드러나는 유일한 자리. 한 달치로는 420px 컨테이너를 못 넘겨 스크롤 자체가 안 생깁니다. DOTOLI-273 전에는 손으로 그린 격자였고 273에서 실물로 바꿨습니다 |

---

## Calendar

월 격자입니다. Figma에서는 `CalendarBottomSheet`(`205:4587`) 안의 인스턴스 `205:4148`로만 등장하고 독립 프레임이 없습니다 — **컴포넌트 세트가 아니라 조립된 인스턴스**라 variant 축이 없습니다.

### 실측 스펙

| 항목          | 값                                                                |
| ------------- | ----------------------------------------------------------------- |
| 월 블록       | `pt-[8px]` · `items-start` · 블록 사이 `gap-[14px]`                |
| 월 라벨       | `heading-5` (18 Bold / ls -1%) · `gray/800`                        |
| 주 행         | `gap-[2px]`                                                        |
| 열            | `CalendarDayButton` 48 × 7 = **336** (열 간격 0)                   |
| 빈 칸         | 앞 달 · 뒷 달 날짜를 그리지 않고 **48 × 48 빈 박스**               |

`282 = 8 + 26 + 248`이고 `248 = 48 × 5 + 2 × 4`입니다(2026년 6월 = 5주). 월 블록 사이는 `296 - 282 = 14`입니다.

**주 수를 고정하지 않습니다.** internal-ui는 42칸(6주 × 7) 고정 배열에 `null`을 채우는데, Figma 6월 격자는 **5주(248)**라 6주를 그리면 빈 줄이 하나 더 생깁니다. 그 달에 필요한 만큼만 만듭니다.

### 결정

- **`dayjs`를 dependency로 추가했습니다.** 대안 세 가지를 비교했습니다.

  | 안              | 문제                                                                             |
  | --------------- | -------------------------------------------------------------------------------- |
  | `@bbodek/utils` | 그 패키지가 `@bbodek/internal-ui`를 dependency로 갖고 있어 **어드민 DS가 통째로 딸려옵니다** ([frontend.md](../frontend.md) 첫 항목) |
  | native `Date`   | 가능은 합니다 — 필요한 건 `getDay()` · 말일 둘뿐입니다. 다만 계열이 커질 때 포맷 · 비교가 손으로 쌓입니다 |
  | **`dayjs` 직접** | 선택. internal-ui도 결국 같은 라이브러리를 쓰므로 **한 겹 없이 같은 것을 뭅니다**  |

  **플러그인은 얹지 않았습니다** — `utc` · `timezone`이 필요한 것은 「오늘」 판정인데 오늘 표시는 소비 앱이 `dateLabels`로 넘기고(DOTOLI-373) `disabled` · `isHoliday`는 COM-009가 서버 판정으로 못박았습니다. `rollup.config.mjs` `external` 등록까지 마쳤고 `dist`에 인라인되지 않은 것을 확인했습니다.

- **날짜 계산은 DS가, 판정은 소비 앱이 합니다.** 격자 배치(1일의 요일 · 말일 · 주 나누기)는 순수 달력 계산이라 DS가 하고, `holidays` · `disabledDates`는 배열로 받습니다 — **internal-ui `useCalendarDays`와 같은 분업**입니다.

- **주말은 `Calendar`가 스스로 붉게 칠합니다.** COM-009가 「토요일 · 일요일 · 한국 법정 공휴일」을 휴일로 정의하는데, 그중 **토·일은 날짜에서 결정되는 사실**이라 서버 판정을 기다릴 이유가 없습니다. `CALENDAR_WEEKEND_DAYS`로 `dayjs().day()`를 보고 `isWeekend`를 셀에 실어, `isWeekend || holidays.has(...)`로 `CalendarDayButton`에 넘깁니다.

  **「앱이 자체 판정하지 않는다」에 어긋나지 않습니다.** 그 조항이 막는 것은 **법정 공휴일**을 앱이 추측하는 것이고, 그쪽은 여전히 `holidays`로만 들어옵니다. 소비자가 매달 모든 토·일을 배열에 나열하지 않아도 되고, 요일 헤더(`StickyCalendar`)가 이미 일·토를 무조건 붉게 그리고 있어 **머리와 격자의 색이 어긋나던 것도 함께 맞습니다.**

  `holidays`에는 이제 **평일 공휴일만** 넣으면 됩니다. 주말을 중복해 넣어도 결과는 같습니다.

- **`selectedType` 5종을 `selectedDates` 하나로 풉니다.** `CalendarDayButton`의 축을 소비자가 셀마다 지정하게 하면 범위의 `start` · `middle` · `end`를 매번 계산해 넣어야 합니다. `resolveCalendarSelectedType`이 대신 정합니다.

  | 입력                              | 결과                                              |
  | --------------------------------- | ------------------------------------------------- |
  | `useRange=false`                  | 배열에 든 날짜가 전부 `selected` (다중 선택 포함) |
  | `useRange=true` · 1개             | `selected`                                        |
  | `useRange=true` · 2개 이상        | 최소 = `start` · 최대 = `end` · 사이 = `middle`   |

  **정렬은 문자열 비교로 합니다.** `YYYY-MM-DD`는 사전순이 곧 시간순이라 `dayjs` 비교가 필요 없습니다.

  **`useRange`는 축이 아니라 계산 스위치입니다.** Figma에 없는 prop이고, 「고른 날짜만 칠할지 사이를 이을지」는 **화면 정책**이라 DS가 정할 수 없습니다 — 실제로 사용 예시 `485:1210`(주문 요일 다중 선택)과 `485:1516`(기간 선택)이 갈립니다.

- **`month`는 1-indexed입니다.** `dayjs`가 0-indexed지만 그것은 라이브러리 사정이고, `{ year: 2026, month: 6 }`이 6월이어야 소비자가 헷갈리지 않습니다. 변환은 `CALENDAR_MONTH_INDEX_OFFSET`이 한 곳에서 흡수합니다.

- **`months`를 소비자가 넘깁니다.** internal-ui는 `year` 하나로 12개월을 통째로 만드는데, biz-ui는 사용 예시가 전부 **몇 달치만 이어 붙인 연속 스크롤**입니다(`205:4115`는 6 · 7 · 8 · 9월). 어디부터 어디까지 보여줄지는 COM-009의 「1년 초과 미래」 같은 정책이 정하므로 소비 앱이 넘깁니다.

- **빈 칸을 `<div>`로 둡니다.** 앞뒤 달 날짜를 회색으로 그리지 않는 것이 Figma이고(6월 격자 첫 줄이 한 칸 비어 있습니다), 버튼이 아니라 자리만 차지하면 되므로 `CalendarDayButton`을 쓰지 않습니다. internal-ui도 `CalendarEmptyDay`로 갈라 뒀습니다. 읽을 내용이 없어 `aria-hidden`을 겁니다 (DOTOLI-345에서 CLAUDE.md 「장식 요소와 상태 요소」에 맞춤).

- **시작 요일은 `weekStartDay` 값으로 받습니다** (DOTOLI-345). 주문 메인 개편 시안이 월요일 시작으로 그려졌는데 DS Figma에는 시작 요일 축이 없어(StickyCalendar 세트는 `useDateSelect` · `useWeekday`뿐) 코드에만 둔 옵션입니다.

  | 결정 | 이유 |
  | --- | --- |
  | boolean(`isMondayStart`) 대신 값 | 상태가 아니라 「어느 요일부터」라는 값이고, 값 객체면 다른 요일이 필요할 때 키만 늘립니다 |
  | 값은 `sunday` · `monday` 둘 | 쓰는 화면이 있는 것만 엽니다. `CALENDAR_WEEK_START_DAY_INDEXES`가 `dayjs().day()` 인덱스로 바꿉니다 |
  | 기본값 `sunday` | 기존 소비처가 그대로 동작합니다 |

  **바뀌는 것은 앞 빈 칸 수 하나입니다.** `(1일의 day() − 시작 인덱스 + 7) % 7`이고, 주말 판정(`isWeekend`)은 원래 `day()`로 날짜에서 정하므로 열 위치와 상관없이 맞습니다. 머리글 순서는 [`StickyCalendar`](#stickycalendar)가 같은 값을 받아 돌립니다. 둘을 같이 쓰는 [`CalendarBottomSheet`](#calendarbottomsheet)는 값을 한 번만 받아 양쪽에 내립니다.

- **날짜 라벨은 `dateLabels`로 받습니다 (DOTOLI-373).** `[{ dateString, label, labelTheme? }]`를 `Map`으로 바꿔 칸마다 찾습니다. 오늘이 언제인지, 해지일이 언제인지는 소비 앱이 정하고 DS는 그리기만 합니다(`holidays` · `disabledDates`와 같은 분업). 라벨 문구는 `formatCalendarDateLabel`에 넘겨 `aria-label` 끝에 붙입니다. 숫자가 늘 올라가 있으므로([`CalendarDayButton`](#calendardaybutton) 「구현 결정」) 주 묶음에 `mt-[6px]`을 늘 줘서 월 제목과 숫자 사이를 12로 둡니다. DOTOLI-373은 라벨이 있을 때만 거는 `CALENDAR_WEEKS_LABEL_SLOT_STYLE`이었고 DOTOLI-374에서 `CALENDAR_WEEKS_STYLE`에 합쳤습니다. 월 블록 안쪽 여백이라 블록 위치를 재서 스크롤하는 소비 앱 effect에는 영향이 없습니다.

- **등록된 기간은 `markedRanges`로 받습니다.** 날짜마다 `resolveCalendarMarkedType`이 기간을 찾아 시작 · 끝이 같으면 `single`, 시작일 `start`, 끝일 `end`, 나머지 `middle`을 정합니다. 기간끼리 겹치지 않는다고 보고 처음 찾은 기간을 씁니다. 기간 이름은 기간 안 모든 날의 `aria-label` 끝에 붙여, 글자가 시작 칸에만 보여도 스크린 리더에는 날마다 읽힙니다. 시작일 · 끝일이 보이는 달 밖이어도 문자열 비교라 그대로 동작합니다.

- **격자 시맨틱(`role='grid'`)을 아직 넣지 않았습니다.** [`CalendarDayButton`](#calendardaybutton)에서 미룬 자리인데, **여기서도 넣지 않았습니다** — `role='grid'`는 `row` · `gridcell`과 함께 가야 하고 그러면 `CalendarDayButton`의 `aria-pressed`를 `aria-selected`로 바꿔야 합니다. 요일 헤더를 가진 [`StickyCalendar`](#stickycalendar)까지 한 격자에 들어와야 열 머리가 성립하는데 **그 셋을 함께 감싸는 것은 `CalendarBottomSheet`(DOTOLI-274)**라, 거기서 세 컴포넌트를 한 번에 보고 정합니다.

### API

| prop            | 필수 | 기본값  | 비고                                                        |
| --------------- | ---- | ------- | ----------------------------------------------------------- |
| `months`        | ✅   | —       | `[{ year, month }]`. `month`는 **1-indexed**. 배열 순서가 표시 순서 |
| `selectedDates` |      | —       | `'YYYY-MM-DD'` 배열                                          |
| `useRange`      |      | `false` | `true`면 최소~최대를 범위로 이음                             |
| `weekStartDay`  |      | `'sunday'` | 주 시작 요일. `CALENDAR_WEEK_START_DAYS`. 앞 빈 칸 수가 바뀜 |
| `holidays`      |      | —       | `'YYYY-MM-DD'` 배열. **평일 공휴일만** — 주말은 컴포넌트가 스스로 칠함 |
| `disabledDates` |      | —       | `'YYYY-MM-DD'` 배열                                          |
| `dateLabels`    |      | —       | `[{ dateString, label, labelTheme? }]` (DOTOLI-373) |
| `markedRanges`  |      | —       | `[{ startDate, endDate, markedLabel? }]`. 등록된 기간 막대. `disabledDates`와 상관없이 그림 |
| `onDateClick`   |      | —       | `({ dateString }) => void`                                   |
| `onDisabledDateClick` | | —     | `disabledDates` 칸 탭. `({ dateString }) => void`. 없으면 비활성 칸은 탭을 안 받음 (DOTOLI-360) |
| `className`     |      | —       | 바깥 스택에 적용                                              |

```tsx
// 단일 선택
<Calendar
  months={[{ year: 2026, month: 6 }]}
  selectedDates={['2026-06-29']}
  holidays={holidays}
  onDateClick={({ dateString }) => setDate(dateString)}
/>

// 범위 선택 — 사이가 middle로 이어집니다
<Calendar
  months={[{ year: 2026, month: 6 }, { year: 2026, month: 7 }]}
  selectedDates={[start, end]}
  useRange
/>
```

### 디자인 확인 필요

| 항목            | 내용                                                                                                     |
| --------------- | ---------------------------------------------------------------------------------------------------------- |
| 격자 폭         | `48 × 7 = 336`인데 인스턴스 폭은 **340**입니다. 남는 4가 의도인지, 셀을 늘려 채워야 하는지                    |
| 빈 칸           | 앞뒤 달 날짜를 아예 안 그립니다. 회색으로 보여 주는 안이 있었는지                                            |
| 월 블록 간격    | 14인데 월 라벨 위 `pt-8`이 따로 있어 실제 시각 간격은 22입니다. 둘 중 하나로 합쳐야 하는지                      |
| 숨은 8월 블록   | 인스턴스에 `738:1868`(8월)이 **`hidden`으로** 들어 있습니다. 연속 스크롤 예시를 만들다 남긴 것으로 보이는지     |
| 범위 + 비활성   | 범위 안에 비활성 날짜가 끼면 `middle` + `disabled`가 됩니다(심볼 `205:1713`은 있음). 범위를 끊어야 하는지        |

### Storybook

`apps/storybook/src/stories/biz-ui/Calendar.stories.tsx`, `meta.title`은 `core/biz-ui/Calendar`.

| 스토리               | 보는 것                                                                |
| -------------------- | ---------------------------------------------------------------------- |
| `Default`            | 컨트롤로 `months` · `selectedDates` · `holidays` · `disabledDates`를 직접 넣어 본다 |
| `Range`              | 같은 `selectedDates`에 `useRange`만 켜고 끈다 — **띠가 이어지는 자리**   |
| `WithStickyCalendar` | `StickyCalendar` 아래 월이 이어 스크롤되고, 탭으로 다중 선택이 쌓인다     |
| `WeekStartDay`       | `sunday` · `monday`를 나란히. 6월(월요일 시작)과 11월(일요일 시작)로 빈 칸 0 ↔ 6이 갈리고, 머리글 순서와 주말 색이 함께 따라오는지 본다 |
| `DisabledDateClick`  | 비활성 날짜를 탭하면 `onDisabledDateClick`이 그 날짜를 돌려준다           |
| `DateLabels`         | 오늘(2026-12-15 고정) primary, 성탄절 · 삼일절은 숫자 색, 3/2 해지일 gray. 선택 범위 · 비활성 칸과 섞여도 숫자 높이가 같은지 본다 |

---

## CalendarBottomSheet

계열 셋을 [`BottomSheet`](./bottom-sheet.md) 안에 조립합니다. 섹션 주석 `302:1716`이 「**단일 컴포넌트 (속성 없음)**」이라고 적어 둔 대로 **variant 축이 없고, 자기 시각도 없습니다** — 여백 두 값 외에는 전부 남의 것입니다.

### 실측 스펙

심볼 `205:4587` (380 × 615)의 자식은 넷입니다.

| 자식               | 위치 · 크기       | 어디서 오는가                              |
| ------------------ | ----------------- | ------------------------------------------ |
| `HeaderBar`        | `0, 0` · 380 × 55 | `BottomSheet`가 `title` · `onClose`로 그림  |
| `StickyCalendar`   | `0, 55` · 380 × 82 | DOTOLI-272                                 |
| `middleBody`       | `0, 55` · 380 × 560 | **이 티켓** — `px-[20px] pt-[94px] pb-[24px]` |
| `BottomActionBar`  | `0, 523` · 380 × 92 | `BottomSheet`의 `actionBarOption`             |

`615 = 55 + 560`이고 `523 + 92 = 615`라 **액션 바가 바디 위에 겹칩니다.** 바디가 스크롤하고 바가 바닥에 붙는 `floating`의 모양 그대로입니다.

#### `pt-[94px]`이 `pt-[12px]`이 되는 이유

Figma는 `StickyCalendar`를 `middleBody`와 **형제로 두고 위에 겹쳐** 놨습니다(둘 다 `y=55`). 그래서 바디가 자기 위쪽에 바 높이만큼 패딩을 비워 둡니다 — `94 = 82 + 12`입니다.

구현은 [`StickyCalendar`](#stickycalendar)가 `sticky top-0`이라 **흐름 안에서 82를 차지합니다.** 겹치지 않으므로 남는 것은 12뿐입니다. `94`를 그대로 옮기면 바 아래가 두 번 비게 됩니다.

### 결정

- **`BottomSheet`의 `actionBarOption`을 그대로 통과시킵니다.** DOTOLI-270이 액션 바를 시트가 소유하도록 정했으므로 여기서 다시 그리지 않습니다. `variant`도 `BottomActionBarProps`에 딸려 와서 `floating`(기본)이면 Figma대로 바닥에 붙고 `solid`면 콘텐츠 끝에 붙습니다.

- **`calendarOption`으로 `CalendarProps`를 통째로 받습니다.** 필드를 다시 나열하면 `Calendar`에 축이 늘 때마다 두 곳을 고쳐야 합니다 — 「타입 중복 금지」이고, `BottomSheet`가 `BottomActionBarProps`를 통째로 받는 것과 같은 형태입니다.

  **`weekStartDay`만 예외로 최상위에 둡니다** (DOTOLI-345). 요일 머리글(`StickyCalendar`)과 격자(`Calendar`)가 같은 값을 받아야 열이 맞는데, `calendarOption` 안에 두면 머리글 쪽으로 따로 넘겨야 해서 둘이 갈릴 수 있습니다. 그래서 `calendarOption` 타입에서 `Omit`으로 빼고 시트가 한 값을 양쪽에 내립니다. `DateBottomSheet`는 `useWeekday={false}` 고정이고 날짜 격자도 없어 이 옵션을 받지 않습니다.

- **`dateSelectOption`이 필수입니다.** 연도 이동은 앱 상태(현재 연도 · 이동 핸들러 · 연도 시트 열기)가 있어야 성립하고, Figma 인스턴스도 항상 켜져 있습니다. `useWeekday`는 기본 `true`로 두되 열어 뒀습니다.

- **바디가 격자를 가운데로 세웁니다(`items-center`).** [`Calendar`](#calendar)가 `w-fit`(7 × 48 = 336)이라 바디보다 좁을 수 있는데, **PC에서 열릴 수 있다는 요구로 시트에 `max-w-[480px]`이 생기면서** 그 차이가 실제로 벌어졌습니다(480 − 40 = 440 안의 336). `items-start`면 격자만 왼쪽에 몰리는데, [`StickyCalendar`](#stickycalendar)의 요일 헤더는 바가 이미 `items-center`라 가운데 있어서 **머리와 격자의 열이 어긋납니다.**

  980 폭에서 실측해 요일 헤더와 격자의 열이 `322~370 … 610~658`로 **완전히 일치**하는 것을 확인했습니다. 375 폭에서는 바디 안쪽이 335이고 격자가 336이라 0.5px씩 넘치는데, `items-start`일 때 오른쪽으로만 1px 넘치던 것이 양쪽으로 나뉜 것이라 오히려 대칭입니다.

- **`title` 기본값은 `'날짜 선택'`입니다.** 심볼(`I205:4132;146:586`)의 문구이고 이 컴포넌트의 용도 그 자체라 기본값으로 두되, 화면마다 다를 수 있어 덮어쓸 수 있게 열었습니다.

- **높이를 고정하지 않았습니다.** 심볼은 615인데 `BottomSheet`가 `max-h-full` + 바디 `flex-1 scroll-y`라 **내용이 길면 화면 높이까지 자라고 그 안에서 스크롤**합니다. 달을 몇 개 넘기느냐로 높이가 정해지는 것이 실제 동작에 맞고, 615라는 값도 특정 기기 기준이라 일반화할 근거가 없습니다. 아래 「디자인 확인 필요」에 올렸습니다.

- **격자 시맨틱(`role='grid'`)을 결국 넣지 않기로 했습니다 — 계열 3티켓이 미뤄 온 결정입니다.**

  [`CalendarDayButton`](#calendardaybutton)과 [`Calendar`](#calendar)에서 「셋을 함께 감싸는 `CalendarBottomSheet`에서 보겠다」고 미뤄 뒀고, 여기서 셋을 다 보고 내린 결론은 **이 디자인에는 단일 격자가 맞지 않는다**입니다.

  | 걸림돌 | 내용 |
  | --- | --- |
  | 열 머리의 위치 | `role='columnheader'`가 성립하려면 요일 줄이 격자 **안의 첫 `row`**여야 합니다. 그런데 요일 줄은 `sticky`로 떠 있고 여러 달이 그 아래를 지나갑니다 — 한 격자의 머리가 아니라 **여러 격자의 공용 머리**입니다 |
  | 달이 여럿 | 월 라벨(`26년 6월`)이 주 행 사이에 끼어 있어 `row`가 아닌 것이 격자 안에 섞입니다. 달마다 격자를 쪼개면 요일 머리가 달마다 필요해지는데 Figma에는 하나뿐입니다 |
  | 끝 행이 짧음 | 마지막 주가 3칸이라 열 수가 행마다 다릅니다. `aria-colcount`를 맞추려면 빈 칸까지 `gridcell`로 만들어야 합니다 |

  **그래서 지금 형태를 유지합니다** — 날짜는 각자 `<button aria-pressed>`이고 격자 role은 없습니다. `role='grid'`를 어중간하게 얹으면 보조기술이 격자 탐색(방향키 이동)을 기대하는데 구현이 없어 **없는 것보다 나쁩니다.**

  **대신 남은 진짜 구멍은 이름입니다.** 날짜 버튼의 접근성 이름이 `15`처럼 숫자뿐이라 몇 월인지 읽히지 않습니다. `CalendarDayButton`이 `aria-label`을 열어 두지 않아 여기서 채울 수 없고, 그건 CLAUDE.md 「폼 컨트롤 공통 6」(접근성 이름은 소비자가 붙인다)에 비추면 **DOTOLI-271이 빠뜨린 것**입니다. 아래 「디자인 확인 필요」가 아니라 **후속 수정 티켓** 감입니다.

- **폴더는 계열 안입니다.** `components/Calendar/CalendarBottomSheet/`. 서브 컴포넌트를 만들지 않았습니다 — 조립뿐이라 가를 것이 없습니다.

### API

| prop               | 필수 | 기본값        | 비고                                                       |
| ------------------ | ---- | ------------- | ---------------------------------------------------------- |
| `isOpen`           | ✅   | —             | `BottomSheet`로 전달                                        |
| `calendarOption`   | ✅   | —             | `CalendarProps` 그대로                                      |
| `dateSelectOption` | ✅   | —             | `StickyCalendar`의 연도 이동                                |
| `actionBarOption`     |      | —             | `BottomActionBarProps` 그대로. 없으면 액션 바를 안 그림      |
| `title`            |      | `'날짜 선택'` | 헤더 제목이자 시트의 접근성 이름                             |
| `useWeekday`       |      | `true`        | 요일 헤더 줄                                                 |
| `weekStartDay`     |      | `'sunday'`    | 머리글과 격자에 함께 내림. `calendarOption`에는 넣을 수 없음  |
| `isDimmed`         |      | `true`        | `BottomSheet` 기본값                                         |
| `onClose`          |      | —             | 헤더 닫기 · 배경 탭 · ESC 공통                               |
| `target`           |      | `'portal'`    | `Portal`로 전달                                              |
| `className`        |      | —             | 시트에 적용                                                  |

```tsx
<CalendarBottomSheet
  isOpen={isOpen}
  onClose={close}
  dateSelectOption={{ year, onPrevYear, onNextYear, onYearClick: openYearSheet }}
  calendarOption={{
    months: [6, 7, 8].map((month) => ({ year, month })),
    selectedDates,
    holidays,          // 서버 판정 (COM-009)
    disabledDates,
    useRange: true,
    onDateClick: ({ dateString }) => toggle(dateString),
  }}
  actionBarOption={{ action: { label: '확인', onClick: submit } }}
/>
```

### 디자인 확인 필요

| 항목            | 내용                                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------------------ |
| 시트 높이       | 심볼은 615 고정인데 구현은 내용에 따라 자랍니다(최대 화면 높이). 짧은 달 하나만 보여 줄 때 시트가 낮아져도 되는지 |
| 액션 바 없는 형태 | 심볼에는 항상 `확인`이 있습니다. 탭 즉시 확정되는 화면이 있는지 (`actionBarOption`을 선택으로 열어 뒀습니다) |
| 보여 줄 달 범위 | 심볼은 3개월이고 사용 예시 `205:4115`는 4개월입니다. COM-009의 「1년 초과 미래」와 어떻게 맞물리는지 |

### Storybook

`apps/storybook/src/stories/biz-ui/CalendarBottomSheet.stories.tsx`, `meta.title`은 `core/biz-ui/CalendarBottomSheet`.

| 스토리          | 보는 것                                                            |
| --------------- | ------------------------------------------------------------------ |
| `Default`       | 단일 선택. 컨트롤로 `title` · `useWeekday` · `weekStartDay` · `isDimmed`를 바꾼다 |
| `MondayStart`   | `weekStartDay='monday'` — 머리글 「월 … 일」과 격자 열이 맞는지        |
| `Range`         | `useRange` — 두 날짜를 고르면 사이가 이어지고, 셋째를 고르면 다시 시작 |
| `WithoutAction` | `actionBarOption` 없이 — 액션 바가 빠졌을 때 바디 하단                 |

네 스토리 모두 트리거 버튼으로 엽니다 (`confirm-modal.md` 「Storybook」과 같은 이유).

---

## DateBottomSheet

연 · 월을 칩으로 고르는 시트입니다. Figma 세트 `687:2505`, 심볼 `687:2486`(`type=month`) · `687:2495`(`type=year`).

**요구사항 출처가 두 곳입니다.** biz-ui 심볼은 모양만 있고 조건이 없어서, 고객 비즈 파일의 [BIL-002 / BIL-003 날짜 · 년도 선택](https://www.figma.com/design/LomGIAwvPAkyRbBcGbk9rs/%EA%B3%A0%EA%B0%9D-%EB%B9%84%EC%A6%88?node-id=1404-39228&m=dev) (`1404:39228`) 스펙 패널을 함께 봤습니다.

> ② **연도 네비게이션** — 좌우 캐럿 탭 → 작년/내년 이동. 연도 표기 탭 → BIL-003 년도선택 바텀시트 노출
> ③ **월 선택 칩** — Chip 12개, 한 행에 4개, 3행 배치. 단일 선택, 현재 조회 중인 월이 활성. **이용시작 전 월 미노출**
> ②b **년도 칩 목록** — Chip, 한 행에 4개. **노출 개수는 사용자 가입일 등 이용 연수에 따라 가변**. 최신 연도 내림차순. **칩 탭은 즉시 선택되지 않고 하단 선택 버튼으로 확정**. 이용시작 전 년도 미노출
> ④ **하단 액션부** — [선택] 탭 → 해당 연월로 거래내역 조회, 바텀시트 닫힘

### Variant 축

| 축     | Figma 값           | 구현        |
| ------ | ------------------ | ----------- |
| `type` | `month`(기본) · `year` | 그대로 prop |

`type`이 **네 가지를 함께 정합니다** — 제목 · 칩 라벨 형식 · 배치 · 연도 네비게이션 유무. 파생시킬 다른 prop이 없어 축으로 둡니다.

### 실측 스펙

| 항목            | `month`                                      | `year`                          |
| --------------- | -------------------------------------------- | ------------------------------- |
| 제목            | `날짜 선택`                                   | `년도 선택`                      |
| 연도 네비게이션 | `StickyCalendar` (`useWeekday=false`)         | **없음**                         |
| 콘텐츠 여백     | `px-[20px] py-[24px]`                         | 같음 (단 첫 자식이라 위 여백 6, 아래 참고) |
| 배치            | 4열 균등 · `gap-[10px]`                       | **같음** (아래 「결정」)          |
| 칩 라벨         | `1월` ~ `12월`                                | `26년` (2자리)                   |
| 하단            | `BottomActionBar` (`전체 거래명세서 보기` + `선택`) | `BottomActionBar` (`확인`)  |

시트 안 첫 자식의 위 여백은 `BottomSheet`가 6으로 덮습니다. 그래서 `StickyCalendar`가 있으면 그 바가, 없으면 콘텐츠가 위 여백 6을 받습니다. 근거는 [bottom-sheet.md](./bottom-sheet.md) 「결정」(DOTOLI-382)에 있습니다.

칩 자체는 [`Chip`](./chip.md)과 정확히 일치합니다 — `px-[20px] py-[6px]`(= 높이 32) · `rounded-full` · 선택 `gray/900` + 흰 글자 · 기본 흰 배경 + `gray/200` 테두리. **신규 토큰이 없습니다.**

### 결정

- **제어 전용입니다 — internal-ui의 하이브리드를 따르지 않았습니다.**

  internal-ui `CalendarProvider`는 외부 `value` 위에 **내부 초안(`internalValue`)을 따로 들고** 확정 시점에만 `onChange`를 발사합니다. 스펙의 「칩 탭은 즉시 선택되지 않고 하단 버튼으로 확정한다」와 같은 모양이라 그대로 옮길지 검토했습니다.

  **옮기지 않은 이유는 그쪽이 초안을 든 진짜 이유가 여기 없기 때문입니다.** internal-ui는 **범위 선택**이라 시작만 찍힌 `{ startDate, endDate: null }`이라는 **유효하지 않은 중간 상태**가 생깁니다. 탭마다 `onChange`를 쏘면 미완성 범위가 소비자에게 넘어가므로 초안이 필요했습니다. 이 시트는 **월 하나 · 연도 하나**라 한 번의 탭이 곧 완성된 값입니다.

  **더 결정적인 것은 확정 버튼의 주인입니다.** [`CalendarBottomSheet`](#calendarbottomsheet)와 같이 `actionBarOption`을 통과시키는 구조라 **확정 버튼의 `onClick`이 이미 소비자 것**입니다. 시트가 초안을 들면 확정 경로가 둘(시트의 `onConfirm` + 소비자의 `action.onClick`)로 갈라지고, 소비자의 핸들러는 초안 값을 알 수 없습니다. CLAUDE.md 「폼 컨트롤 공통 4」의 「제어 전용」과도 결이 맞습니다.

  **초안이 필요한 화면은 소비 앱이 `useState` 하나로 만듭니다** — 시트를 열 때 확정값을 초안에 넣고, `action.onClick`에서 초안을 확정값으로 올리면 됩니다.

- **`options`를 소비자가 넘깁니다.** 스펙이 「이용시작 전 연/월 미노출」 · 「노출 개수는 이용 연수에 따라 가변」이라고 못박아 **가입일을 아는 쪽만 목록을 만들 수 있습니다.** 월도 같은 규칙이라 함께 열었고, 1~12월 기본 목록은 `DATE_BOTTOM_SHEET_MONTH_OPTIONS`로 내보냅니다.

  **연도 정렬도 소비자 몫입니다** — 「최신 연도 내림차순」은 배열 순서로 표현되고, DS가 다시 정렬하면 소비자가 뒤집을 수단이 없어집니다.

- **연도도 월과 같은 4열 균등 그리드입니다 — DS 심볼이 아니라 소비 앱 스펙을 따랐습니다.** biz-ui `687:2495`는 연도 칩이 hug로 그려져 있어 처음엔 `flex-wrap`으로 옮겼는데, **BIL-003이 연도도 「Chip, 한 행에 4개」로 못박고 있습니다.** wrap은 폭에 따라 개수가 바뀌어 380에서는 4+3이지만 [`BottomSheet`](./bottom-sheet.md)의 상한 480에서 **5+2**가 됐습니다(실측). 380 프레임만 보면 두 방식이 같아 갈리지 않던 자리이고, **DS 심볼 쪽이 작게 잡힌 실수로 확인받았습니다.**

  `type` 분기가 사라져 `DateBottomSheetOptions`가 배치를 하나만 갖습니다. 상수도 `DATE_BOTTOM_SHEET_OPTION_*`로 합쳤고, 쓰이지 않던 `DATE_BOTTOM_SHEET_MONTH_COLUMN_COUNT`는 지웠습니다 — `grid-cols-4`는 Tailwind가 소스에서 스캔해야 해서 상수가 클래스를 만들 수 없습니다.

- **`Chip`을 수정하지 않고 `basis-0 grow`로 4열을 채웁니다.** 월 칩은 Figma가 `flex-[1_0_0] min-w-px`인데 `Chip`은 `w-fit shrink-0`입니다. `flex-1`을 className으로 얹으면 **같은 프로퍼티(`flex-shrink` · 사실상 `width`)를 두 번 지정**해 결과가 클래스 순서가 아니라 **CSS 생성 순서**로 정해집니다. `basis-0 grow`는 `flex-basis` · `flex-grow`만 건드려 충돌이 없고, 주 축 크기가 `flex-basis`로 정해지므로 `w-fit`이 무력화됩니다.

  실측상 가장 긴 `10월`이 약 69px이고 열 몫이 77.5px(`(380 - 40 - 30) / 4`)이라 `shrink-0`이 걸릴 일도 없습니다.

  **그리드 칸마다 `flex` 래퍼를 하나 둡니다.** `grid`에서는 `grow`가 무효라 칸을 flex 컨테이너로 만들어야 칩이 늘어납니다. 래퍼 없이 `flex-wrap`으로 하면 **`options`가 걸러져 마지막 줄이 짧을 때 남은 칩이 늘어나 열이 어긋납니다.**

- **`year`는 연도 네비게이션이 없습니다.** `dateSelectOption`을 선택으로 두고 준 경우에만 그립니다 — 심볼이 `month`에만 갖고 있고, 연도 시트에서 또 연도를 넘기는 것은 순환입니다.

- **라디오 그룹 이름을 `useId`로 만듭니다.** `Chip`의 `selectMode='single'`이 `<input type="radio">`라 같은 `name`으로 묶여야 화살표 키 이동과 단일 선택이 성립합니다. 시트가 두 개 열릴 수 있어(월 → 연도) 이름이 겹치면 안 됩니다.

- **월 ↔ 연도 연결은 DS가 아니라 소비 앱이 배선합니다.** [`CalendarBottomSheet`](#calendarbottomsheet)의 「연도 시트 연결 — DOTOLI-275에서 확인」 항목이 여기로 닫힙니다. **연결에 필요한 것이 전부 공개 API로 이미 있습니다** — `dateSelectOption.onYearClick`이 뷰를 바꾸고, `type` · `options` · `value`가 그 뷰를 그립니다(`title`은 `type`에서 파생됩니다). `Linked` 스토리가 그 배선을 그대로 보여 줍니다.

  **연결 동작은 확인받았고 계약으로 둡니다** (DOTOLI-275). 코드로 강제하지 않으므로 소비 앱이 지킵니다.

  | 트리거 | 동작 |
  | --- | --- |
  | 월 시트의 `26년▼` 탭 | **연도 뷰로 교체** |
  | 연도 뷰에서 연도 선택 후 확정 버튼 | 연도를 적용하고 **월 뷰로 복귀** |
  | 연도 뷰의 닫기 · 배경 탭 | **월 뷰로 복귀** (시트는 닫지 않음) |

  **시트는 하나만 마운트하고 내용만 갈아 끼웁니다** (DOTOLI-286). 시트를 둘 두고 `isOpen`을 번갈아 켜는 배선이 더 직관적으로 보이지만, [`Overlay`](./overlay.md)는 「닫힘 애니메이션은 없습니다」대로 **`isOpen=false`면 즉시 언마운트**합니다. 그래서 한쪽이 사라지고 다른 쪽이 **같은 커밋에서 새로 마운트**돼 `animate-bottom-sheet`(250ms 슬라이드업)과 딤의 `animate-fade-in`이 처음부터 다시 재생됩니다. 사용자 눈에는 **하나의 시트가 리셋되는 깜빡임**으로 보입니다 — 내용만 바뀌기를 기대하는 자리라 어긋납니다.

  `isOpen`을 켜 둔 채 props만 바꾸면 React가 `<dialog>`와 콘텐츠 래퍼를 **재사용**하므로 애니메이션이 다시 돌지 않습니다. Storybook 렌더로 월 → 연도 → 월 왕복 내내 두 노드가 동일하고 열린 `dialog`가 계속 1개인 것을 확인했습니다.

  **별개 오버레이를 위에 쌓는 경우(COM-008 이탈 모달 등)는 해당하지 않습니다** — 아래 시트가 마운트를 유지해 재생될 것이 없습니다. 딤이 두 겹으로 겹치므로 위쪽에 `isDimmed={false}`를 줍니다.

  **묶은 컴포넌트를 만들지 않았습니다.** 동작이 정해진 것과 「컴포넌트가 하나여야 한다」는 다른 문제입니다 — **묶인 형태에 대응하는 Figma 심볼이 없어** 이름과 API를 DS가 지어내야 하고, 연도 시트의 확정 버튼이 DS 소유로 넘어와 `actionBarOption`의 뜻이 「월 시트 것만」으로 바뀝니다. [`FaqAccordionList`](./faq-accordion.md)처럼 열림 상태만 든 래퍼로 묶는 것 자체는 이 DS에서 성립하지만, **그쪽은 Figma에 리스트 심볼이 있었습니다.** 공개는 되돌리기 비대칭이라 **두 번째 화면이 같은 흐름을 요구할 때** 묶습니다.

- **하단 왼쪽 링크(`전체 거래명세서 보기`)는 소비자가 `subAction`으로 넣습니다.** 착수 시점에는 [`BottomActionBar`](./bottom-action-bar.md)가 좌측을 tonal gray로 고정하고 있어 **아이콘 달린 text 버튼을 표현할 수단이 없었고**, 이 문서의 「디자인 확인 필요」에 「액션 바 API를 넓힐지 판단 필요」로 올라가 있었습니다. **DOTOLI-277이 그 슬롯을 열어 해소됐습니다** — 시트는 `actionBarOption`을 그대로 통과시키므로 여기서 더 할 것이 없습니다. 거래내역 화면 전용 문구라 DS가 소유하지 않는 것은 그대로입니다.

### 후속 수정 — `CalendarDayButton`의 `aria-label` (DOTOLI-271)

이 티켓에 함께 넣었습니다. [`Calendar`](#calendar)가 그리는 날짜 버튼의 접근성 이름이 `15`처럼 **숫자뿐이라 몇 월인지 읽히지 않았습니다.** `CalendarDayButton`이 `aria-label`을 열어 두지 않아 채울 수가 없었고, 이는 CLAUDE.md 「폼 컨트롤 공통 6」(접근성 이름은 소비자가 붙인다 — `aria-label` · `aria-labelledby`만 열어 둔다)을 빠뜨린 것입니다.

| 파일 | 변경 |
| --- | --- |
| `CalendarDayButton/types` | `Pick<…, 'aria-label'>` 추가 |
| `CalendarDayButton.tsx`   | `<button>`에 통과 |
| `Calendar/shared/utils/formatCalendarDateLabel.ts` | 신규 — `2026년 6월 15일` |
| `Calendar/CalendarMonth.tsx` | 날짜 버튼마다 전달 |

**표기용 `formatCalendarYear`(`26년`)와 달리 연도를 줄이지 않습니다.** 버튼 이름은 앞뒤 맥락 없이 혼자 읽히기 때문입니다.

### API

| prop               | 필수 | 기본값             | 비고                                              |
| ------------------ | ---- | ------------------ | ------------------------------------------------- |
| `isOpen`           | ✅   | —                  | `BottomSheet`로 전달                               |
| `options`          | ✅   | —                  | 노출할 월(1~12) 또는 연도 목록. **순서가 표시 순서** |
| `value`            | ✅   | —                  | 선택된 월 또는 연도                                |
| `onChange`         | ✅   | —                  | `({ value }) => void`. **탭 즉시 발사**            |
| `type`             |      | `'month'`          | `'month'` · `'year'`                               |
| `title`            |      | type별 기본값       | `'날짜 선택'` · `'년도 선택'`                       |
| `dateSelectOption` |      | —                  | 주면 연도 네비게이션 줄이 생김 (`month`용)          |
| `actionBarOption`  |      | —                  | `BottomActionBarProps` 그대로                      |
| `isDimmed`         |      | `true`             | `BottomSheet` 기본값                                |
| `onClose`          |      | —                  | 헤더 닫기 · 배경 탭 · ESC                           |
| `target`           |      | `'portal'`         |                                                    |
| `className`        |      | —                  | 시트에 적용                                         |

```tsx
// 월 선택 — 확정은 소비자가 action에서, 왼쪽 링크는 subAction
const [draft, setDraft] = useState(month);

<DateBottomSheet
  isOpen={isOpen}
  options={DATE_BOTTOM_SHEET_MONTH_OPTIONS}
  value={draft}
  onChange={({ value }) => setDraft(value)}
  dateSelectOption={{ year, onPrevYear, onNextYear, onYearClick: openYearSheet }}
  actionBarOption={{
    subAction: {
      label: '전체 거래명세서 보기',
      size: 'sm',
      variant: 'text',
      iconOption: { iconKey: 'receipt' },
      onClick: goList,
    },
    action: { label: '선택', onClick: () => commit(draft) },
  }}
  onClose={close}
/>

// 연도 선택 — 목록은 가입 연수로 소비자가 만든다
<DateBottomSheet
  type='year'
  isOpen={isOpen}
  options={[2026, 2025, 2024, 2023, 2022]}
  value={year}
  onChange={({ value }) => setYear(value)}
  actionBarOption={{ action: { label: '확인', onClick: commit } }}
/>
```

### 디자인 확인 필요

| 항목                  | 내용                                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 헤더가 variant마다 다름 | `year`는 진짜 `HeaderBar`(h-55 · 닫기 Bold `gray/800` + X 14)인데 `month`는 일회성 헤더(닫기 **SemiBold** `gray/700` + X **16**)입니다. `HeaderBar`로 통일했습니다 |
| 연도 줄 여백 2px      | `StickyCalendar`는 위 12 · 아래 16인데 여기 심볼은 위 10 · 아래 14입니다. 같은 요소를 두 번 그린 것으로 보고 재사용했습니다 |
| 월 칩 폰트            | 심볼이 `Inter:Medium`으로 잡혀 있습니다(연도 칩은 `Pretendard:SemiBold`). Figma 폴백으로 보고 `label-semibold`로 통일했습니다 |
| 이용시작 전 미노출    | 목록을 소비자가 만들게 했습니다. DS가 최소 연/월을 받아 거르는 편이 나은지                                          |
| 뷰 교체 시 높이 점프  | 월(12칩 3행) ↔ 연도(칩 수 가변)의 높이가 달라 교체 순간 시트가 즉시 늘거나 줄어듭니다. 재진입 깜빡임과 별개이고 모션 정의가 없어 그대로 뒀습니다 |

### Storybook

`apps/storybook/src/stories/biz-ui/DateBottomSheet.stories.tsx`, `meta.title`은 `core/biz-ui/DateBottomSheet`.

| 스토리   | 보는 것                                                                     |
| -------- | --------------------------------------------------------------------------- |
| `Month`  | 12칩 4×3 격자 + 연도 네비게이션 + 하단 `전체 거래명세서 보기` text CTA. 컨트롤로 `type` · `title` · `options`를 바꾼다 |
| `Year`   | 7칩 wrap 배치 — 한 행 4개, 둘째 줄 3개                                        |
| `Linked` | **월 시트의 `26년▼` → 연도 뷰**. Figma에 연결 정의가 없어 구현으로 확인하는 자리 — 시트 하나를 유지한 채 내용만 교체해 **재진입 깜빡임이 없는 것**을 보는 자리이기도 하다 |
