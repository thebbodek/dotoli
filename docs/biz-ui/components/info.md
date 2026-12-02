# Info 계열 구현 기록

`apps/biz-ui/src/components/Info` 구현 기록입니다. 공통 개발 규칙은 [`apps/biz-ui/CLAUDE.md`](../../../apps/biz-ui/CLAUDE.md)를 따르고, 여기에는 Info 계열 고유 사실만 둡니다.

Figma: [Info 섹션](https://www.figma.com/design/IGi6n6Cz0bB54WWlhivIOH/-Design-system--BIZpartner?node-id=177-520&m=dev) (`177:520`).

**섹션 이름은 Info지만 계열 폴더에는 이름이 `Info`로 시작하는 것만 넣습니다.** 같은 섹션의 `IconCircle` · `Divider` · `NotificationCard`는 Info 전용이 아니라 범용이라 단독 폴더입니다 — [icon-circle.md](./icon-circle.md) · [divider.md](./divider.md).

## 구현 현황

| 컴포넌트     | 티켓       | 설명                                                       |
| ------------ | ---------- | ---------------------------------------------------------- |
| `InfoField`  | DOTOLI-236 | `layout` 2종 × `size` 2종. 라벨 + 값 2요소. 상태 축 없음                |
| `InfoItem`   | DOTOLI-237 | `theme` 2종. 인포 아이콘 + 안내 문구                       |
| `InfoBanner` | DOTOLI-260 | `theme` 5종 × `isSticky`. 배경·테두리가 있는 안내 배너      |

## 계열 공통 결정

- **`shared/`를 열지 않았습니다.** 셋을 다 구현한 지금도 겹치는 조각이 없습니다 — `InfoField`는 라벨+값, `InfoItem`은 아이콘+안내문구, `InfoBanner`는 거기에 배경·테두리·액션이 붙습니다. Order 계열이 DOTOLI-233에서 실제 중복(`· 휴일` 접미어)이 생긴 뒤에야 열었던 것과 같은 기준입니다.

  **`InfoItem`과 `InfoBanner`가 가장 가까운데도 묶지 않았습니다.** 겹치는 것은 `iconKey='info'` + `weight='fill'` 두 값뿐이고, 나머지는 전부 갈립니다 — 아이콘 크기(16 ↔ 15), 타이포(`body` ↔ `label`), 문구 색(테마별 ↔ `gray/800` 고정), 그리고 **테마 축의 의미 자체가 다릅니다**(`InfoItem`은 아이콘+문구 2색, `InfoBanner`는 배경+테두리+아이콘 3색). 상수 두 개를 공유하려고 계열 결합을 만들 이유가 없습니다.

- **문구 줄바꿈은 셋 다 `break-all`입니다.** `InfoBanner`의 Figma export는 `word-break: break-word`지만, 이 빌드에 `break-words` 클래스가 없다는 사실(아래 InfoField 「결정」)이 그대로 유효합니다. 소스에 리터럴로 넣으면 생성되긴 하나, **측정된 이득 없이 같은 계열에 두 번째 줄바꿈 정책을 들이게 되므로** 형제와 맞췄습니다.

---

## InfoField

Figma: 컴포넌트 세트 `132:471`. 심볼은 `132:468`(horizontal · md, 304×27) · `132:469`(vertical · md, 292×54) · `1456:194`(horizontal · sm, 304×20) · `1456:198`(vertical · sm)입니다.

라벨과 값 2요소를 그리는 표시 전용 컴포넌트입니다. 상태 축이 없어 `<div>` + `Typography` 2개로 렌더합니다.

### Variant 축

| 축       | 값                        |
| -------- | ------------------------- |
| `layout` | `horizontal` · `vertical` |
| `size`   | `md` · `sm`               |

기본값은 Figma 세트의 첫 심볼을 따라 `horizontal` · `md`입니다. `size` 값 이름은 `CtaButton` · `IconCircle`과 같은 `md`/`sm` 표기입니다.

### 실측 스펙

| 항목      | `horizontal`                  | `vertical`                 |
| --------- | ----------------------------- | -------------------------- |
| 레이아웃  | `flex-h-stack` · `justify-between` · gap 16px | `flex-v-stack` · gap 2px |
| padding   | `py-[2px]`                    | 없음                       |
| 라벨      | `body` · `gray/600`           | `body` · `gray/600`        |
| 값        | `body-semibold` · `gray/700`  | **`heading-4`** · `gray/700` |
| 높이      | 27.2 (2 + 23.2 + 2)           | 54.2 (23.2 + 2 + 29)       |

위 표는 `md`입니다. `sm`은 레이아웃 · 색이 같고 타이포와 여백만 한 단계씩 줄입니다.

| 항목    | `horizontal` · `sm`              | `vertical` · `sm`               |
| ------- | -------------------------------- | ------------------------------- |
| padding | 없음                             | 없음                            |
| 라벨    | `label` · `gray/600`             | `label` · `gray/600`            |
| 값      | `label-semibold` · `gray/700`    | `body-semibold` · `gray/700`    |
| 높이    | 20.3                             | 45.5 (20.3 + 2 + 23.2)          |

**두 레이아웃의 실질적인 차이는 값의 타이포입니다** — 라벨은 양쪽 다 `body`/`gray/600`으로 같고, 값만 16px SemiBold(`body-semibold`)에서 20px SemiBold(`heading-4`)로 커집니다.

폭은 문서 프레임이 304 / 292px인데 실제로는 fill입니다.

바인딩된 hex가 기존 토큰과 전부 일치해 신규 토큰이 없습니다 (`gray/600` `#69738c` · `gray/700` `#4c566e`).

Storybook 렌더의 계산값으로 두 레이아웃을 대조했고 박스·padding·gap·타이포·색이 전부 일치합니다.

### 결정

- **`heading-4`의 letter-spacing은 토큰 값(`-0.01em`)이 맞습니다.** Figma codegen이 이 심볼에서 `tracking-[-1px]`을 내보내는데, 변수 원값 `-1`을 %가 아니라 px로 찍은 것입니다. **바인딩 변수로 확인했습니다** — heading 전 계열이 `letterSpacing/neg1`(= `-1`)을 공유하고, 렌더값이 폰트 크기의 정확히 1%입니다(20px → `-0.2px`). 이 레포는 설명 텍스트가 아니라 **변수/렌더를 따르는 것이 원칙**인데(→ [frontend.md](../frontend.md) 「특이사항」), 변수 쪽이 토큰과 같으므로 원칙대로 토큰을 건드리지 않았습니다. 같은 확인 과정에서 `heading-1`은 반대로 **변수가 34px이라 토큰(36px)을 고쳤습니다** — 근거가 페이지 설명이 아니라 변수라서 방향이 갈린 것입니다.
- **`layout`을 union 2종으로 받습니다.** 값 유무로 파생시킬 수 없습니다 — 라벨·값이 양쪽 레이아웃에 똑같이 있고 배치만 다릅니다. `Divider`의 `type`과 같은 이유입니다.
- **vertical 값을 감싼 Figma 래퍼 `94:876`은 생략했습니다.** `w-full` 래퍼라 레이아웃에 아무것도 더하지 않습니다. horizontal 라벨을 감싼 `94:325`(「라벨 영역」)는 처음에 같이 생략했다가, 아래 `labelWidth` 때문에 `span`으로 되살렸습니다. 값 텍스트의 `flex-[1_0_0]`도 그 래퍼가 있어야 의미가 있어 같이 걷어냈습니다. **같이 딸려 있던 `min-w-px`는 래퍼와 무관한 축소 가드라 걷어내면 안 되는 것이었고, 아래 항목에서 되살렸습니다.**
- **`whitespace-nowrap`·`truncate`를 넣지 않고 줄바꿈되게 뒀습니다.** Figma 심볼에는 nowrap이 있지만 hug 표현입니다. **높이가 고정이 아니라서** 문구가 길면 행이 늘어날 뿐 무너지지 않습니다. `Divider`의 `text`를 말줄임으로 막은 것과 갈리는데, 거기는 `h-[20px]` 고정이라 줄바꿈이 곧 레이아웃 붕괴였습니다. `QuantityStepper` 상품명과 같은 판단입니다.
- **값에 `min-w-0 break-all`을 겁니다** (`INFO_FIELD_VALUE_STYLE`). 줄바꿈에 맡기는 것만으로는 **끊길 곳이 없는 문자열**(이메일 · URL · 공백도 하이픈도 없는 주문번호)에서 컨테이너를 벗어납니다. 폭 304px에 그런 45자 문자열을 넣어 실측한 값입니다.

  | 값 | 없음 | `min-w-0` | `min-w-0 break-all` |
  | --- | --- | --- | --- |
  | horizontal | 101.8px 넘침 | 0 | 0 |
  | vertical | 204.5px 넘침 | 204.5px 넘침 | 0 |

  **vertical에서는 `min-w-0`만으로 부족합니다.** 열 플렉스라 `min-width`가 제약 축이 아니고, `items-start`로 hug된 자식의 fit-content가 전체 문자열 폭 그대로입니다. `word-break: break-all`이 min-content를 1글자로 떨어뜨려야 접힙니다. 영어 단어가 중간에 잘리는 것은 감수합니다 — 값이 ID·번호·주소 같은 데이터라 산문이 아닙니다. internal-ui도 `InputFeedback`·`SelectBaseFeedback`에서 `break-all`을 씁니다.

  **`break-words`(`overflow-wrap: break-word`)는 후보에서 빠집니다 — 이 빌드에 클래스 자체가 없습니다.** 소스 어디에서도 쓰지 않아 Tailwind가 생성하지 않았고, 런타임에 붙여도 `overflow-wrap: normal`입니다(DOTOLI-237에서 확인). 쓰려면 소스에 리터럴로 넣어 생성시켜야 합니다.

  `min-w-0`은 horizontal에서만 필요합니다(행 플렉스라 `min-width: auto`가 축소를 막음). vertical에는 영향이 없지만 두 레이아웃이 같은 값 스타일을 쓰도록 한 문자열로 둡니다.
- **horizontal은 라벨과 값 사이에 최소 간격 16px(`gap-[16px]`)을 둡니다.** 처음에는 간격 0이었습니다. 짧은 값은 `justify-between`으로 오른쪽 끝에 밀려 티가 안 났지만, 두 줄 넘는 값(주문 중지 사유)은 라벨 바로 옆에 붙어서 시작했습니다. 간격은 `justify-between`과 같이 동작합니다. 짧은 값은 지금처럼 오른쪽 끝에 붙고, 긴 값만 라벨에서 16px 떨어진 자리부터 줄바꿈됩니다. 8px(biz-ui의 다른 `justify-between` 행 관례)도 후보였는데, 두 줄 문장 옆에서는 여전히 붙어 보여 16을 골랐습니다. Figma 세트도 같은 값(변수 `16`)입니다.
- **horizontal 값은 오른쪽 정렬(`text-right`)입니다.** 줄바꿈된 긴 값도 각 줄을 오른쪽 끝에 맞춥니다. 짧은 값이 `justify-between`으로 오른쪽 끝에 붙으므로, 긴 값만 왼쪽에 맞추면 한 목록 안에서 값의 기준선이 둘로 갈립니다. Figma 세트 값 텍스트(`94:327`)도 RIGHT입니다. vertical은 값이 라벨 아래에 오므로 왼쪽 그대로이고, 그래서 정렬은 공통 `INFO_FIELD_VALUE_STYLE`이 아니라 레이아웃별 `VALUE`에 둡니다.
- **라벨은 줄어들지 않습니다(`shrink-0`).** 값이 길면 라벨까지 같이 눌려 한 글자씩 줄바꿈될 수 있었습니다. 둘 다 길 때는 라벨을 지키고 값이 줄바꿈됩니다. 대신 라벨이 컨테이너보다 길면 넘치는데, 실제 라벨은 2~5자라 감수합니다.
- **`size=sm`을 추가했습니다.** 주문 관리 변경 이력 카드를 전부 가로형 InfoField로 통일했는데, 고정주문 카드는 패키지 행만 24개라 `md`로는 너무 길었습니다. 글씨를 14px로 내리고 가로형의 `py-[2px]`를 없애 행 높이를 27에서 20으로 줄였습니다. 세로형 `sm`은 지금 쓰는 곳이 없지만 축을 두 레이아웃에 다 두려고 같이 만들었고, 값은 `heading-4` 20에서 `body-semibold` 16으로 한 단계 내렸습니다. 스타일은 레이아웃만 따르는 것(`INFO_FIELD_LAYOUT_STYLES`: 배치 · 값 정렬)과 레이아웃 × 크기를 따르는 것(`INFO_FIELD_SIZE_STYLES`: 여백 · 라벨/값 타이포)으로 나눴습니다.
- **`labelWidth`는 숫자(px)를 받아 라벨 래퍼 `span`에 `style={{ minWidth }}`로 넣습니다.** 여러 행의 값 시작선을 맞출 때 씁니다. 최소 폭이라 라벨이 더 길면 그만큼 늘어납니다. 처음에는 `'min-w-[80px]'` 같은 Tailwind 클래스 문자열을 받았는데, Tailwind는 소스에 적힌 클래스만 CSS로 만들어서 쓰는 쪽이 아무 값이나 넣으면 조용히 적용이 안 됐습니다(스토리북 컨트롤에 `w-[10px]`을 넣어도 반응 없음). 값이 화면마다 달라지는 치수라 `TextArea` 높이 · `HeaderBarProgress` 폭처럼 `style`로 넘깁니다. 래퍼의 `shrink-0`은 그대로 둡니다. 빼면 값이 긴 행에서 라벨이 `minWidth`보다 길 때 줄어들어 두 줄로 꺾이고, `labelWidth`가 없을 때는 「사유」가 「사 / 유」로 쪼개집니다(폭 304 실측). 래퍼를 flex로 둔 것은 인라인 `span` 안에 `Typography`를 넣으면 부모 line-height가 줄 높이에 끼어들기 때문입니다. Figma에는 숫자 컴포넌트 속성이 없어서 인스턴스에서 「라벨 영역」 프레임의 min width를 덮어씁니다.
- **`value`는 `ReactNode`입니다 (DOTOLI-366).** 주문 관리 변경 이력 카드(BP-204)가 「5박스 ➔ 4박스」에서 바뀐 뒤 값만 `blue-500`으로 칠합니다. InfoField에는 `theme` 축이 없어 강조 색이 파생될 곳이 없으므로 `Toast`처럼 `[&_strong]:`로 DS가 색을 갖지 않고, 쓰는 쪽이 `Typography`의 `color`로 칠합니다. 안쪽 `Typography`에 `variant`를 주지 않으면 크기·굵기는 바깥 값 타이포를 그대로 따릅니다. 문자열을 넘기던 기존 사용처는 그대로 동작합니다.
- **`label`·`value` 둘 다 required입니다.** 라벨-값 쌍이라 한쪽만 있으면 컴포넌트가 성립하지 않습니다. `Badge`의 `label`, `OrderBox` 항목의 `itemName`·`quantity`와 같은 처리입니다.
- **`<dl>`/`<dt>`/`<dd>`를 쓰지 않고 `<div>` + `Typography`로 갑니다.** internal-ui는 라벨-값 쌍을 description list로 그리고(`Select/Multi/shared/MultiSelectBaseResultPanel.tsx:11` · `Filter/FilterTrigger.tsx:58`), biz-ui `Typography`도 `as='dt'`·`as='dd'`를 이미 받습니다(`TYPOGRAPHY_ELEMENTS`). 그래도 따라가지 않은 이유는 **`<dl>`이 쌍 하나를 감싸는 태그가 아니라 여러 쌍을 담는 "목록" 태그**이기 때문입니다.

  | 구조 | 결과 |
  | --- | --- |
  | 소비처가 `<dl>` 하나에 필드 3개 | 목록 1개 · 항목 3개 — 「셋이 한 묶음」이 전달됨 |
  | **InfoField가 자기 `<dl>`을 렌더** | **1개짜리 목록 3개** — 묶음 정보가 사라지고 필드마다 「목록, 항목 1개」가 반복됨 |

  internal-ui의 두 사례는 필터 선택 개수 · 셀렉트 결과 개수라 **애초에 반복되지 않는 단일 쌍**이라 이 문제가 없습니다. InfoField는 카드에 여러 개 쌓일 가능성이 커서 조건이 다릅니다. **아직 쓰는 화면이 없어 단일인지 반복인지 모르는 상태**라, 되돌리기 쉬운 쪽을 골랐습니다.

  **소비처가 생기면 다시 봅니다.** 그때 답은 `<dl>`을 InfoField 안으로 넣는 것이 아니라, InfoField가 `<div><dt>…<dd>…</div>`만 그리고(HTML5가 허용하는 형태) **묶는 `<dl>`은 소비처가 두는 것**입니다 — 묶음이 정확해지는 대신 InfoField 단독으로는 무효 HTML이 되므로, 실제 사용 형태를 보고 정합니다.

  당시 계열 선례(`OrderBoxCell` · `OrderDateInfo`)가 `div`+`span`인 것은 근거가 되지 않았습니다 — 그 둘은 「박스수/품목명」 · 「날짜/배송정보」라 라벨-값 관계가 아니었습니다. DOTOLI-335에서 `OrderBoxCell`이 없어지고 OrderBox가 「품목/수량」 세로 목록이 되면서 이 기준대로 `<dl>` + `<div><dt><dd>`를 OrderBox가 갖게 됐습니다([order.md 「OrderBox」](./order.md#orderbox)). `OrderDateInfo`도 DOTOLI-336에서 날짜 + 마감 표기 한 줄로 바뀌었습니다.
- **폭을 선언하지 않고 `w-full`입니다.** 304 / 292px은 문서 값입니다. `horizontal`의 `justify-between`이 동작하려면 폭이 필요해서 `w-full`은 컴포넌트가 들고 갑니다.
- **`shrink-0`을 넣지 않았습니다.** `Divider`·`IconCircle`과 달리 내용이 있어 `min-height: auto`가 눌림을 막습니다. 근거 없이 방어 클래스를 늘리지 않습니다.

### API

| prop        | 필수 | 기본값       | 비고                      |
| ----------- | ---- | ------------ | ------------------------- |
| `label`     | ✅   | —            | 라벨                      |
| `value`     | ✅   | —            | 값. `ReactNode`라 일부만 다른 색으로 칠할 수 있음 |
| `layout`    |      | `horizontal` | 2종                       |
| `size`      |      | `md`         | `md` · `sm`               |
| `labelWidth` |     | —            | 라벨 최소 폭(px). `style`의 `minWidth`로 들어감 |
| `className` |      | —            | 담는 쪽의 폭·여백 보정용  |

### 디자인 확인 필요

| 항목                | 내용                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------- |
| `value`에 들어갈 요소 | DOTOLI-366에서 `ReactNode`로 넓혔지만 지금 쓰임은 글자 일부 강조뿐입니다. 뱃지·링크 같은 요소가 값 자리에 들어갈 계획이 있는지 |

### Storybook

`apps/storybook/src/stories/biz-ui/InfoField.stories.tsx`, `meta.title`은 `core/biz-ui/Info/InfoField`. 스토리 6종 (`Default` · `Layouts` · `Sizes` · `LongText` · `LabelWidth` · `WithHighlightedValue`). 실제 폭이 fill이라 데코레이터로 문서 프레임과 같은 `w-[304px]`을 걸어 `horizontal`의 `justify-between` 배치를 봅니다. `LongText`는 긴 값이 행 높이로 흡수되는 것을 확인하는 용도이고 한글 문구만 깝니다. **끊길 곳 없는 문자열(이메일 · URL)은 스토리에 두지 않습니다** — 그 방어는 `break-all`이 맡고 위 「결정」에 실측이 남아 있는데, 스토리에 넣으려면 이메일 형태의 더미 값을 화면에 노출해야 해서 뺐습니다. **한글은 글자마다 줄바꿈 기회가 있어 가드가 있으나 없으나 통과하므로, 이 스토리로는 `break-all`이 검증되지 않는다는 점만 유의합니다.** `LabelWidth`는 `labelWidth={80}`으로 길이가 다른 라벨 세 행을 쌓아, 긴 값이 라벨 폭(80) + 16px 뒤 영역 안에서 오른쪽 정렬로 줄바꿈되는지 봅니다. `WithHighlightedValue`는 `sm` 가로형 `value`에 노드를 넘겨 「5박스 ➔ 4박스」의 「4박스」만 `blue-500`으로 칠한 예입니다. 강조 색은 쓰는 쪽이 정합니다.

---

## InfoItem

Figma: 컴포넌트 세트 `199:841`. 심볼은 `199:840`(gray) · `199:839`(primary)입니다.

인포 아이콘과 안내 문구 한 줄을 그리는 표시 전용 컴포넌트입니다. 상태 축이 없어 `<p>` + `Icon` + `Typography`로 렌더합니다.

### Variant 축

| 축      | 값                  |
| ------- | ------------------- |
| `theme` | `gray` · `primary`  |

기본값은 **Figma 세트의 기본 variant**를 따라 `gray`입니다 — 노드 ID는 `199:839`(primary)가 `199:840`(gray)보다 앞이라 「첫 심볼」로는 설명되지 않고, 세트 기본값이 gray인 것은 codegen이 `theme = "gray"`로 내보내는 것으로 확인했습니다. biz-ui의 다른 `theme` 축(`Badge` · `IconCircle`)이 `primary` 기본인 것과 갈리는 유일한 사례입니다.

### 실측 스펙

| 항목     | 값                                            |
| -------- | --------------------------------------------- |
| 루트     | `flex-h-stack` · gap 4px · 심볼 275×23        |
| 아이콘   | `info` · weight `fill` · 16px                 |
| 문구     | `body` (Medium 16px / lh 1.45 / ls -0.48px)   |

| `theme`   | 아이콘     | 문구       |
| --------- | ---------- | ---------- |
| `gray`    | `gray/300` | `gray/600` |
| `primary` | `blue/200` | `blue/600` |

**아이콘과 문구의 색이 다릅니다.** 그래서 컨테이너의 `text-*`를 상속시키는 방식(`IconCircle` · `Divider`)을 쓸 수 없고 `INFO_ITEM_STYLES`가 `ICON`(클래스)과 `LABEL`(`ColorVariants`)을 따로 들고 갑니다 — `Badge`의 `CONTAINER`/`LABEL`과 같은 형태입니다.

바인딩된 hex가 기존 토큰과 전부 일치해 신규 토큰이 없습니다.

### 결정

- **아이콘 weight는 `fill`입니다.** Figma가 SVG로 내보내 표기가 없어 **경로 구조로 판정했습니다** — 서브패스가 3개(바깥 원 · 「i」의 점 · 「i」의 몸통)인데, Phosphor `regular`였다면 두 번째가 점이 아니라 동심원 링(`Zm0,192a88,88`)이어야 합니다. 렌더에서도 폰트가 `Phosphor-Fill`로 잡히는 것을 확인했습니다. `Icon` 기본값이 `bold`라 **이 컴포넌트는 `weight`를 명시해서 넘깁니다.**
- **Figma의 `h-[23px]` 아이콘 래퍼를 별도 요소로 만들지 않고 `Icon`에 직접 걸었습니다.** 래퍼(`199:845`)는 16px 아이콘을 23px 행에 세로 중앙 정렬하려고 둔 것이고, `Icon`이 이미 `flex-h-stack-center`라 `h-[23px] w-[16px]`만 주면 같은 결과입니다. **`23px`은 Figma 심볼 높이인 동시에 `body` 토큰의 행높이(`1rem × 1.45 = 23.2`)에서 나온 종속값입니다** — `--text-body`가 바뀌면 이 값도 같이 바뀌어야 하는데 어긋나도 경고 없이 아이콘만 반 픽셀씩 밀립니다. `Divider`의 `h-[20px]`은 컨테이너 실측치라 이 종속이 없습니다.
- **루트를 `items-center`가 아니라 `items-start`로 했습니다.** Figma는 `items-center`인데 **심볼 문구가 nowrap 단일 행이라 두 값의 차이가 드러나지 않습니다.** 단일 행에서는 결과가 같고(아이콘 세로중심 11.5 vs 문구 첫 줄 중심 11.6), 문구가 접히면 `items-center`는 아이콘을 전체 블록 한가운데로 띄우는 반면 `items-start`는 첫 줄에 붙여 둡니다. 모바일 WebView라 안내 문구가 접히는 것이 기본값에 가까워 후자를 골랐습니다. 위의 `h-[23px]`이 실제로 일하는 것도 이 조합에서입니다.
- **아이콘을 prop으로 열지 않습니다.** 두 심볼 모두 `info`로 고정입니다(`INFO_ITEM_ICON_KEY`). 다른 아이콘이 필요해지면 그때 엽니다.
- **`aria-hidden`이고 의미는 문구가 집니다.** `IconCircle`과 같은 전제입니다 — [icon-circle.md](./icon-circle.md) 「결정」.
- **아이콘에 `shrink-0`을 겁니다.** 문구가 길면 행 플렉스에서 16px 아이콘이 찌그러집니다. `IconCircle` · `Divider`와 같은 이유입니다.
- **문구에 `min-w-0 break-all`을 겁니다** (`INFO_ITEM_LABEL_STYLE`). 아이콘이 `shrink-0`이라 문구가 유일하게 줄어드는 아이템인데, 기본 `min-width: auto`(= min-content) 때문에 **끊길 곳 없는 토큰이 섞이면 축소되지 않습니다.** 폭 275px에서 실측한 값입니다.

  | 문구 | 없음 | `min-w-0` | `min-w-0 break-all` |
  | --- | --- | --- | --- |
  | 순수 한글 | 0 | 0 | 0 |
  | URL 섞임 (`/`·`.`로 끊김) | 박스 4.3px 넘침 | 글자 4px 넘침 | 0 |
  | 안 끊기는 40자 토큰 | 박스 108px 넘침 | 글자 108px 넘침 | 0 |

  **`min-w-0`만으로는 박스만 줄고 글자는 그대로 넘칩니다** — 박스 폭만 재면 0으로 보여서 놓치기 쉽고, `scrollWidth`로 잉크를 재야 드러납니다. `label`이 산문이라 `break-all`이 영어 단어를 중간에 자르는 것은 감수합니다. 대안인 `break-words`는 이 빌드에 클래스가 없어 후보가 아닙니다(위 InfoField 「결정」).
- **루트가 `<div>`가 아니라 `<p>`입니다.** 같은 패키지의 `InputMessage`가 「아이콘 + 안내 문구」 한 줄을 `<p>`로 감싸는 선례를 그대로 따랐습니다(`Input/shared/InputMessage.tsx`). `label`이 값이 아니라 문장이라 문단이 맞고, 자식이 인라인 span 둘뿐이라 `<p>` 안에 들어가도 유효합니다. `InfoField`가 `<div>`인 것과 갈리는데, 그쪽은 라벨-값 **쌍**이라 문단이 아닙니다.
- **폭을 선언하지 않고 `w-full`입니다.** 심볼 275px은 문구 길이에 따른 hug 값이라 그대로 쓸 수 없습니다. `w-full`을 컴포넌트가 들고 가는 이유는 **부모가 행 플렉스일 때도 문구 폭이 hug로 줄지 않게** 하기 위해서입니다 — 부모가 블록이면 있으나 없으나 같습니다.

### API

| prop        | 필수 | 기본값 | 비고                     |
| ----------- | ---- | ------ | ------------------------ |
| `label`     | ✅   | —      | 안내 문구                |
| `theme`     |      | `gray` | 2종                      |
| `className` |      | —      | 담는 쪽의 폭·여백 보정용 |

### 디자인 확인 필요

| 항목             | 내용                                                                                          |
| ---------------- | --------------------------------------------------------------------------------------------- |
| 접혔을 때 정렬   | 심볼이 단일 행이라 정의가 없습니다. 구현은 아이콘을 첫 줄에 고정했습니다 (위 「결정」)         |
| 아이콘 고정 여부 | 지금은 `info` 하나입니다. 경고·완료 같은 다른 아이콘이 필요한 자리가 생길지                   |

### Storybook

`apps/storybook/src/stories/biz-ui/InfoItem.stories.tsx`, `meta.title`은 `core/biz-ui/Info/InfoItem`. 스토리 3종 (`Default` · `Themes` · `LongText`). 데코레이터로 문서 프레임과 같은 `w-[275px]`을 겁니다. `LongText`는 **문구가 3줄로 접혀도 아이콘이 첫 줄에 남는지**를 봅니다 — 위 `items-start` 결정이 눈으로 확인되는 유일한 자리입니다.

**`break-all`은 이 스토리로 검증되지 않습니다.** 문구가 한글이라 가드가 있으나 없으나 접힙니다. InfoField와 같은 이유로 끊길 곳 없는 더미 문자열을 스토리에 두지 않았고, 실측은 위 「결정」의 표에 남겼습니다.

---

## InfoBanner

Figma: [InfoBanner 섹션](https://www.figma.com/design/IGi6n6Cz0bB54WWlhivIOH/-Design-system--BIZpartner?node-id=129-541&m=dev) (`129:541`), 컴포넌트 세트 `346:1300`.

배경과 테두리를 가진 한 줄 안내 배너입니다. 스크롤에 따라 인라인 ↔ 상단 고정으로 **모양이 바뀌는** 것이 이 컴포넌트의 고유 축입니다.

사용예시는 소비 앱 파일의 [BIL-001 부가세 안내 · 스티키 전환](https://www.figma.com/design/LomGIAwvPAkyRbBcGbk9rs/%EA%B3%A0%EA%B0%9D-%EB%B9%84%EC%A6%88?node-id=1404-38811&m=dev) (`1404:38811`)이고, 인스턴스 3개가 축을 전부 설명합니다.

| 인스턴스     | 자리                    | 크기      |
| ------------ | ----------------------- | --------- |
| `1404:38828` | 총 금액 카드 상단       | 339 × 33  |
| `1404:38833` | 주차 필터 칩 하단       | 340 × 33  |
| `1404:38838` | 스크롤 시 헤더 스택 최하단 | 380 × 34  |

**뒤의 둘은 같은 배너입니다.** 스펙(`1558:17753`)이 「스크롤이 이용 내역 섹션에 도달하면 스티키로 전환 · 영역을 벗어나면 해제」로 정의합니다.

### Variant 축

심볼은 40개이고 완전 조합이 아닙니다. 축 3개(`theme` · `isSticky` · `useAction`)의 완전 조합 20개에, 인라인에만 있는 `title=true` 10개(DOTOLI-296)와 고정 띠지에만 있는 `hasBorder=false` 10개(DOTOLI-341)가 붙습니다.

| 축          | Figma 값                                        | 구현                          |
| ----------- | ----------------------------------------------- | ----------------------------- |
| `theme`     | `primary` · `yellow` · `green` · `red` · `gray` | 그대로                        |
| `isSticky`  | `false` · `true`                                | 그대로                        |
| `useAction` | `false` · `true`                                | **`onClick` 유무로 흡수**     |
| `title`     | `false` · `true` (`true`는 인라인만)             | `title` 문자열 유무로 흡수. 고정 띠지에서도 막지 않음 |
| `hasBorder` | `true` · `false` (`false`는 고정 띠지만)          | 그대로. 인라인에서도 막지 않음 |

`hover` · `pressed` · `disabled`는 정의가 없습니다.

### 실측 스펙

| 항목        | 값                                                            |
| ----------- | ------------------------------------------------------------- |
| padding     | `px-[14px] py-[6px]`                                          |
| gap         | 4                                                             |
| 정렬        | Figma `items-center` → 구현은 **아이콘만 첫 줄**, 캐럿은 가운데 (아래 「DOTOLI-318 · 아이콘은 첫 줄에 붙입니다」) |
| 아이콘      | `info` · weight `fill` · **15px** · 테마별 `*/300`            |
| 문구        | `label` (Medium 14 / lh 1.45 / ls -3%) · `gray/800` — 전 테마 고정 |
| 액션 아이콘 | `caret-right` 16px · `gray/500` · **폭 24** 박스 안 (아래 「아이콘 박스」) |

가로 산술이 그대로 닫힙니다 — `14 + 15 + 4 + 문구 + 4 + 24 + 14 = 380`.

`isSticky`가 바꾸는 것은 셋입니다.

| `isSticky` | 테두리        | radius | 심볼 높이 |
| ---------- | ------------- | ------ | --------- |
| `false`    | 4면 1px       | `6`    | 33        |
| `true`     | **하단 1px만** | 없음   | 34        |

`hasBorder={false}`면 테두리 열만 「없음」이 되고 radius와 높이는 그대로입니다(DOTOLI-341).

**높이는 `useAction` · `hasBorder`와 무관합니다.** 세트 `346:1300`에서 `title=false` 심볼 30개가 전부 33(`isSticky=false`) · 34(`true`)이고, 그중 `hasBorder=false` 10개도 34입니다.

테마별로 갈리는 것은 배경 · 테두리 · 아이콘 3색이고 **바인딩된 hex가 기존 토큰과 전부 일치해 신규 토큰이 없습니다.**

| `theme`   | 배경        | 테두리         | 아이콘       |
| --------- | ----------- | -------------- | ------------ |
| `primary` | `blue/100`  | `blue/200`     | `blue/300`   |
| `yellow`  | `yellow/50` | `yellow/100`   | `yellow/300` |
| `green`   | `green/50`  | `green/100`    | `green/300`  |
| `red`     | `red/50`    | `red/100`      | `red/300`    |
| `gray`    | `gray/100`  | `gray/200`     | `gray/300`   |

**스케일이 테마마다 다릅니다** — `primary` · `gray`는 100/200, 나머지 셋은 50/100입니다. 아래 「디자인 확인 필요」에 올렸습니다.

### 결정

- **`useAction` 축을 `onClick` 유무로 흡수했습니다.** `useAction=true`인데 `onClick`이 없으면 아무 일도 안 하는 화살표가 남고, `onClick`만 주면 조용히 무시됩니다. **두 prop이 항상 같이 움직이므로 축이 하나입니다.** 같은 패키지의 `Overlay`가 이미 이 형태입니다 — 「배경 레이어는 `onClose`가 있을 때만 `<button>`입니다」([overlay.md](./overlay.md) 「결정」). 기준은 `MenuItem`의 `type` → `iconKey`와 같은 「소비자가 정할 것이 있는가」입니다([menu-item.md](./menu-item.md)).

- **액션이 있으면 배너 전체가 `<button>`이고, `CaretRight`는 장식입니다.** 주석 `355:1300`이 「\*선택영역 InfoBanner 전체」라 탭 대상이 배너 전체입니다. Figma는 화살표를 `IconButton` 인스턴스로 두었지만 **그대로 옮기면 버튼 안에 버튼이 들어가 무효 HTML**이 됩니다. 기구현 `IconButton`을 쓰지 않고 `Icon` + 24px 박스로 크기만 맞췄습니다 — `MenuItem`이 카드 전체를 버튼으로 두고 안에는 아이콘만 넣은 것과 같습니다.

- **`isSticky`는 모양 축이지 배치 축이 아닙니다.** `position: sticky`도, 전환 판정도 컴포넌트가 하지 않습니다. 근거는 스펙 자체입니다 — 전환 조건이 「이용 내역 섹션에 도달하면」이고 [미확정]이 「전환 기준 스크롤 위치의 구체적 임계값」이라, **DS가 알 수 없는 정보**입니다. 같은 화면의 다른 배너(`1404:38828`)는 「스크롤해도 스티키로 전환되지 않는다」라 축 자체가 소비자 판단입니다. `HeaderBar`(`w-full`) · `BottomTab`(`shrink-0`)이 배치를 소비 앱에 맡긴 것과 같은 방향입니다.

  **폭이 340 → 380으로 벌어지는 것도 배너의 속성이 아닙니다 — 부모가 다릅니다.** 사용예시에서 인라인 배너(`1404:38833`)는 콘텐츠 컨테이너(`Frame 143`, x=20 · w=340) 안에 있고, 스티키 배너(`1404:38838`)는 **헤더 스택 프레임**(x=0 · w=380) 안에 있습니다. 배너는 두 경우 다 부모를 꽉 채우고 있어 `w-full` 하나로 이미 맞습니다. DS가 폭을 계산할 여지가 없습니다.

  **`top` 오프셋도 DS가 알 수 없습니다.** 스펙 `1558:17753`이 고정 스택 순서를 「업체명 헤더 · 연월 네비게이션 · 주차 필터 칩 · 부가세 미포함 안내」로 정하는데, 배너는 그 4단의 맨 아래 한 칸입니다. Figma에서 배너 y가 **194**인 것이 위 셋의 합(`34 + 54 + 50 + 56`)과 정확히 같습니다 — 앞의 세 요소가 무엇이고 얼마나 높은지는 화면이 아는 정보입니다.

- **전환 모션을 넣지 않았습니다.** Figma에 duration · easing 지정이 없고(CLAUDE.md 「Figma에 없는 시각은 만들지 않습니다 — 모션도 같습니다」), **애니메이션할 대상 자체가 성립하지 않습니다.** 폭 변화가 한 요소의 `width`가 아니라 위 설명대로 부모 교체에서 나오기 때문에 CSS transition으로 이어지지 않습니다.

  소비 앱이 굳이 넣는다면 배너를 인라인 자리에 두고 스티키 진입 시 `-mx-[20px]`로 부모 padding을 상쇄하는 형태가 되는데, 그러려면 **sentinel + `IntersectionObserver`로 진입 순간을 감지**해야 합니다. 그 판정은 위 「전환 임계값」과 같은 정보라 결국 소비 앱 몫이고, `className`으로 얼마든지 얹을 수 있습니다. **DS가 미리 정해 두면 두 종류의 배너(`1404:38828`은 스티키로 전환되지 않습니다) 중 한쪽에만 맞는 모션을 강제하게 됩니다.**

- **`isSticky=true`의 테두리만 `inset-ring`을 못 씁니다.** `inset-ring`은 `box-shadow: inset 0 0 0 Npx`라 **방향이 없어 하단 1px만 그릴 수 없습니다.** `shadow-[inset_0_-1px_0_0_var(--color-*)]`로 대신했고, **같은 box-shadow 기반이라 레이아웃을 차지하지 않는 것은 그대로입니다.** 방향이 필요한 첫 사례였고, 기준은 [CLAUDE.md](../../../apps/biz-ui/CLAUDE.md) 「스타일 규칙」의 표로 올라갔습니다.

- **아이콘 박스 둘 다 크기를 명시합니다 — `Icon`에 `text-*`만 걸면 안 맞습니다.** Phosphor는 아이콘 폰트라 **박스 폭이 `font-size`가 아니라 글리프 advance를 따릅니다.** `text-[15px]`만 준 `info`가 실제로는 13px로 잡혀 문구 시작점이 Figma(33)보다 2px 왼쪽에 섰고, `w-[15px]`로 고정해 맞췄습니다 ([notification.md](./notification.md) 「아이콘 박스를 14로 고정합니다」와 같은 함정). 높이는 DOTOLI-318부터 `size-[15px]`이 아니라 `h-[20px]`입니다(아래 「DOTOLI-318 · 아이콘은 첫 줄에 붙입니다」).

  **액션 박스는 반대로 폭만 줍니다 (`w-[24px]`).** `size-[24px]`로 높이까지 주면 24가 문구 행높이(20.3)를 밀어 **배너가 33이 아니라 36이 됩니다.** Figma에서 IconButton은 `y=4.5`로 33 안에 가운데 정렬돼 있을 뿐 높이를 만들지 않고, 33을 정하는 것은 문구(`6.5 + 20 + 6.5`)입니다. 세로는 래퍼의 `self-center`가 처리하므로 폭만 있으면 됩니다.

- **높이를 고정하지 않습니다 — `h-[33px]`이 없습니다.** 33·34는 하드코딩된 값이 아니라 `py-[6px]` + `label` 행높이(20.3) + 테두리에서 나온 **자연 높이**입니다. 그래서 두 값의 1px 차이도 `border`(4면, 상하 2px)와 `border-b`(1px)의 차이일 뿐이고, 위 결정대로 box-shadow로 옮기면 **두 상태의 높이가 하나로 수렴합니다.** `MenuItem`(82 고정 + `truncate`)과 반대 방향인데, 그쪽은 심볼이 실제로 고정 높이였고 여기는 문구가 소비자 값이라 길이를 DS가 통제할 수 없습니다.

- **문구는 `break-all`이고 말줄임하지 않습니다.** 높이가 자유라 접히면 행이 늘어날 뿐입니다. `break-all`을 고른 근거는 위 「계열 공통 결정」에 있습니다.

- **`ref`를 열지 않았습니다.** 액션 유무로 렌더 엘리먼트가 `<button>` ↔ `<div>`로 갈려서, `ref`를 열려면 판별 유니온으로 타입을 쪼개야 합니다. **스티키 전환을 소비 앱이 하므로 배너 자체에 포커스를 옮길 시나리오가 아직 없어** 비용만 확실합니다. `NavigationListItem`도 안 엽니다. 필요가 확인되면 그때 엽니다.

- **폭을 선언하지 않고 `w-full`입니다.** 사용예시에서 인라인은 339·340, 스티키는 380인데 **차이가 컴포넌트가 아니라 소비 앱의 좌우 마진(20)에서 나옵니다.** 스티키일 때 마진 밖으로 나가 화면 폭을 채우는 것이라, radius가 없고 하단 테두리만 있는 모양과 앞뒤가 맞습니다. `1404:38828`이 339 / x=20.5로 반픽셀인 것은 정렬 오차로 보고 따라가지 않았습니다.

- **히트 영역은 액션이 있을 때만 4px 넓힙니다** (`TOUCH_TARGET_NARROW_STYLE`). 배너 높이가 33이라 권장 44에 못 미쳐 확장이 필요한데, **기본값 6px은 이웃과 겹칩니다.**

  사용예시 `Frame 232`의 좌표가 근거입니다 — 주차 필터 칩(`1404:38597`)이 y=31~63, 배너(`1404:38833`)가 y=71이라 **간격이 8**입니다. Chip은 이미 4px을 물고 있으므로(→ [chip.md](./chip.md)) 배너가 6이면 `4 + 6 = 10 > 8`로 겹쳐 엉뚱한 쪽이 눌리고, 4면 `4 + 4 = 8`로 정확히 맞닿습니다. CLAUDE.md 「나열되는 컴포넌트는 이웃과의 간격을 먼저 봅니다」의 계산 그대로이고, 이웃이 같은 컴포넌트가 아니라 Chip 행이라는 점만 다릅니다.

  **`relative`를 함께 걸어도 소비자의 `sticky`를 덮지 않습니다.** Tailwind가 `sticky`를 `relative` 뒤에 내보내 클래스 나열 순서와 무관하게 `sticky`가 이기고, `sticky`도 위치 지정 요소라 `::before`는 그대로 배너를 기준으로 잡힙니다(렌더에서 확인 — 380 배너에 388 박스). **액션이 없으면 `<div>`에 아무것도 붙지 않습니다.**

- **아이콘은 `aria-hidden`이고 의미는 문구가 집니다.** `InfoItem` · `IconCircle`과 같은 전제입니다. 액션이 있을 때 접근성 이름은 문구가 집니다 — 「부가세 미포함된 단가 기준입니다」가 곧 무엇을 여는지라 [chip.md](./chip.md)와 같은 쪽입니다. **`title`을 주면 `title` + `description`이 이어져 이름이 됩니다**(DOTOLI-296) — 버튼이 여는 대상을 설명하는 텍스트가 전부 이름에 들어가는 것이라 같은 논리입니다.

### DOTOLI-296 · `title`(굵은 첫 줄)

계기는 「고객 비즈」 `LGN-201 아이디 찾기 - 연락처 인증`(`1606:16671`)입니다. 배너 안이 **굵은 1줄 + 본문 2줄**로 그려져 있고, 실측하면 `label-bold`(14 Bold) + `label`(14 Medium)이며 **색은 세 줄 모두 `gray/800`으로 같습니다.**

- **`label`을 `description`으로 개명했습니다 — 파괴적 변경입니다.** biz-ui에서 **`label`은 예외 없이 「주 텍스트」**입니다. 보조 텍스트가 붙는 셋(`MenuItem` · `ToggleListItem` = `label` + `description`, `InfoField` = `label` + `value`)에서 `label`은 전부 위쪽이고, 단독으로 쓰는 열넷(`CtaButton` · `Chip` · `Badge` · `Tag` …)도 그것이 유일한 텍스트입니다.

  `title`이 생기면서 이 배너만 **`label`이 보조 자리로 내려가** 계열 규칙이 깨졌습니다. `ConfirmModal` · `Notification`이 이미 「제목 + 본문」을 `title` + `description`으로 쓰고 있어 그쪽에 맞췄고, 선언 순서도 선례 다섯 개가 전부 **주 텍스트 먼저**라 그대로 따랐습니다.

  **지금 한 이유는 비용입니다.** `InfoBanner`는 DOTOLI-260으로 최근 나왔고 소비 앱(`biz-customer-app` · `bbodek-internal`)에서 실사용이 아직 없습니다. 어차피 이번 티켓이 API를 건드리므로 **한 번에 나가면 소비 앱이 한 번만 대응**합니다 — [`BottomActionBar`](./bottom-action-bar.md)가 DOTOLI-277에서 `confirm`·`cancel`을 개명하며 「비즈파트너 앱이 쓰기 시작하면 이 비용이 급격히 올라갑니다」로 든 것과 같은 판단입니다.

- **`highlight`가 아니라 `title`입니다.** [`Toast`](./toast.md) · [`NotificationCard`](./notification-card.md)의 `highlight`는 **같은 줄 앞쪽에 붙는 인라인 조각이고 색이 갈립니다.** 여기는 **별도 줄이고 색이 같아** 뜻이 충돌합니다. 두 문서가 「함께 움직인다」고 묶어 둔 이름이라 재사용하면 셋이 서로 다른 것을 가리키게 됩니다. `ConfirmModal` · `Notification`의 `title` + `description` 쌍이 biz-ui 자체 선례입니다.

- **`ReactNode`로 열지 않았습니다 — 아직 필요가 확인되지 않아서입니다.** 자매 DS `@bbodek/internal-ui`의 대응물 `Alert`는 `title` · `content`를 **둘 다 `ReactNode`**로 열어 뒀는데, 그쪽을 따라가지 않았습니다.

  근거는 두 가지입니다. **첫째, LGN-201이 실제로 요구하는 것은 줄바꿈 하나뿐이고 그건 `\n`으로 이미 충족됩니다.** 둘째, `string` → `ReactNode`는 **비파괴 확장이고 반대는 파괴적**이라 [CLAUDE.md](../../../apps/biz-ui/CLAUDE.md)의 「공개는 되돌리기 비대칭이라 필요가 확인될 때 여는 순서로 갑니다」가 그대로 적용됩니다. 나중에 여는 비용은 낮고, 열었다 닫는 비용은 높습니다.

  참고로 소비 앱(`bbodek-internal`)의 `<Alert>` 36곳에서도 **`title` 13곳이 전부 문자열**이고 JSX는 `content`에서만 4곳(전부 문장 중간 강조)입니다. **다만 이건 보조 근거로만 둡니다** — internal-ui `AlertHeading`이 `truncate`로 한 줄을 강제하고 있어 JSX가 없는 것이 수요의 부재인지 제약의 결과인지 갈리고, 어드민·데스크톱의 사용 분포로 모바일 타깃의 수요를 추정하는 것은 [CLAUDE.md](../../../apps/biz-ui/CLAUDE.md)가 경계하는 교차 추론과 같은 종류이기 때문입니다.

  **[`Toast`](./toast.md) · [`NotificationCard`](./notification-card.md)의 `highlight`는 사정이 달랐습니다** — 그쪽은 문장 중간 강조 요구가 실제로 있고 당시 API로는 표현할 수 없었습니다. **DOTOLI-297에서 둘 다 `ReactNode`로 전환하며 `highlight`를 걷어냈고, `InfoBanner`는 그 범위에 넣지 않았습니다** — 여기서 필요한 모양은 「굵은 첫 줄 + 본문」이라 `\n`으로 이미 충족되고, 위 두 근거가 그대로 남아 있기 때문입니다.

- **텍스트 두 줄을 래퍼로 묶었습니다.** `min-w-0 flex-1`이 `Typography`에서 래퍼(`INFO_BANNER_TEXT_STYLE`)로 올라갔고, **래퍼는 높이를 더하지 않습니다** — `title`이 없을 때 배너 높이가 `6 + 20.296875 + 6 = 32.296875`로 종전과 같은 것을 렌더로 확인했습니다.

  **`<p>`가 아니라 `<span>`입니다.** `onClick`이 있으면 배너가 `<button>`이 되는데, `<button>`의 콘텐츠 모델은 phrasing content라 **`<p>`를 넣으면 무효 마크업**입니다. Figma가 `<p>` 세 개로 그린 것을 그대로 옮길 수 없는 이유입니다.

- **~~`items-center`를 유지합니다.~~ — DOTOLI-318에서 뒤집었습니다.** 이제 아이콘은 첫 줄에 붙고 캐럿만 가운데입니다. 근거는 아래 「DOTOLI-318 · 아이콘은 첫 줄에 붙입니다」.

- **`whitespace-pre-line`을 래퍼에 걸어 `title`도 함께 받습니다.** 심볼의 본문 2줄이 **명시적 줄바꿈**이라 없으면 폭에 따라 다른 자리에서 접힙니다. **`break-all`과 같은 자리**라 상속으로 두 줄에 다 닿고, 지금 심볼의 `title`은 한 줄이지만 **두 줄짜리가 와도 API가 안 바뀝니다.**

  선례는 [`ConfirmModal`](./confirm-modal.md)입니다(`CONFIRM_MODAL_TEXT_STYLE` — 래퍼에 걸어 제목까지 덮음). [`Notification`](./notification.md)은 `NOTIFICATION_DESCRIPTION_STYLE`로 **본문에만** 국한하므로 이 자리의 선례가 아닙니다.

- **`title`과 본문 사이 gap은 0입니다.** Figma에서 이 텍스트가 **`<text>` 노드 하나**(`2014:8273` · 293 × 60)라 세 줄이 별도 프레임이 아니라 **한 텍스트 안의 줄바꿈 + 혼합 굵기**입니다. 나눌 itemSpacing이 애초에 없어서 `flex-v-stack`에 `gap`을 주지 않았고, 줄 간격은 `label` 행높이가 그대로 냅니다.

  검산도 맞습니다 — 텍스트 60 = `3 × 20`(Figma 텍스트 박스), 배너 72 = `6 + 60 + 6`. 구현은 `3 × 20.296875 = 60.890625`, 배너 `72.890625`로 **줄당 0.3px 차이**인데, 이는 [chip.md](./chip.md)가 기록한 것과 같은 기존 오차입니다.

### DOTOLI-318 · 아이콘은 첫 줄에 붙입니다

- **루트를 `items-start`로 바꾸고 아이콘에 `h-[20px]`을 줬습니다. Figma와 다릅니다.** Figma `2863:17016`은 3줄 배너에서도 가운데 정렬을 명시합니다 — 아이콘 y 29(중심 36.5), 캐럿 y 24.5(중심 36.5), 배너 높이 73(중심 36.5)으로 셋이 같습니다. 그런데도 바꾼 근거는 `InfoItem`이 이미 같은 판단을 했기 때문입니다(위 InfoItem 「결정」 `items-start` 항목) — 「모바일 WebView라 안내 문구가 접히는 것이 기본값에 가까워」 `items-start` + 행높이만큼의 아이콘 높이(`h-[23px]`)를 골랐습니다. `InfoBanner`만 `items-center`로 남아 **계열 안에서 두 줄 이상일 때 아이콘 위치가 갈려 있었습니다.** Figma를 되돌려 따르기 전에 이 항목을 먼저 봅니다.

  **`20`은 `label` 토큰의 행높이에서 나온 종속값입니다** (`0.875rem × 1.45 = 20.3`). `title`의 `label-bold`도 행높이 1.45라 `title`이 있어도 같은 20입니다. `Icon`이 이미 `flex-h-stack-center`라 15px 글리프가 20 박스 안에서 가운데 옵니다. `InfoItem`의 `h-[23px]`과 같은 구조이고 같은 약점이 있습니다 — `--text-label`이 바뀌면 경고 없이 아이콘만 어긋납니다.

- **캐럿은 `self-center`로 가운데에 둡니다.** 루트가 `items-start`가 되면 캐럿까지 위로 붙는데, 이번에 옮길 대상은 좌측 아이콘뿐입니다. 캐럿은 배너 전체가 버튼이라는 표시라 블록 가운데가 맞고, Figma도 그렇습니다.

- **한 줄 배너는 회귀가 없습니다.** 종전 `items-center`에서 아이콘 위 여백이 `(20.3 − 15) / 2 = 2.65`, 바꾼 뒤가 `(20 − 15) / 2 = 2.5`로 0.15px 차이입니다. 아이콘 박스(20)가 문구 행(20.3)보다 낮아 배너 높이도 그대로입니다. `biz-customer-app` 주문 메인의 수정 안내 배너가 한 줄이라 확인이 필요했던 부분입니다.

### DOTOLI-341 · `hasBorder`(테두리 없는 띠지)

계기는 주문 메인 시안의 수정 마감 안내 띠지(`241:21528`, 「모레(목) 18시까지 수정할 수 있어요」)입니다. 380 × 34에 radius가 없어 고정 띠지 모양인데 하단 선도 없습니다. DS 세트 `346:1300`에 `hasBorder` 축이 생겼고, `false` 심볼 10개(`1205:2573` ~ `1205:2605`)는 전부 `isSticky=true`입니다. 테두리를 뺀 것 말고는 `346:1297`과 같습니다(배경 · padding · gap · 아이콘 · 캐럿 · 높이 34).

- **인라인에서도 막지 않았습니다. Figma와 다릅니다.** Figma에는 `isSticky=false` + `hasBorder=false` 심볼이 없지만, `hasBorder`를 `isSticky`와 상관없는 prop으로 열었습니다. 인라인에서 끄면 `inset-ring`만 빠지고 배경과 radius 6은 남습니다.

  근거는 둘입니다. 이 컴포넌트가 이미 Figma에 없는 조합을 막지 않고 있습니다. `title`은 인라인 심볼뿐인데 고정 띠지에서도 받습니다(DOTOLI-296). 그리고 테두리를 빼는 것 말고 DS가 새로 정하는 값이 없습니다. [StatusAlertBanner](./status-alert-banner.md)도 Figma에 없던 「액션만 있음」을 막지 않았고, 나중 시안에서 그 조합이 실제로 추가됐습니다.

  판별 유니온으로 `isSticky: true`일 때만 받게 하는 안(DOTOLI-339 `CtaButton` `size` · `description` 선례)도 봤습니다. Figma 조합과 정확히 맞지만 `InfoBannerProps`가 `interface`에서 유니온 `type`이 되고, 막아서 얻는 것은 디자인에 없는 모양 하나를 못 만들게 하는 것뿐입니다. 그 모양은 「디자인 확인 필요」에 올렸습니다.

- **`hasBorder`는 테두리만 끕니다. radius는 계속 `isSticky`가 정합니다.** 그래서 `INFO_BANNER_INLINE_STYLE`(`rounded-6 inset-ring`)에서 ring 두께 `inset-ring`을 빼 테마 맵의 `RING`에 합쳤습니다(`inset-ring inset-ring-blue-200`). 두께와 색이 따로 있으면 색만 빠졌을 때 `inset-ring`이 `currentColor`로 남아 문구 색 테두리가 그려집니다. 한 값으로 묶으면 `hasBorder`가 끄는 대상이 테마별 값 하나가 되고, 두께와 색을 한 문자열에 담은 `STICKY_RING`과 모양도 같아집니다(`Badge`의 `BADGE_STYLES` 선례). `INFO_BANNER_INLINE_STYLE` · `INFO_BANNER_STYLES`의 값이 바뀌었지만 `biz-customer-app` · `biz-ui-playground`에서 import하는 곳은 0건입니다.

- **기본값은 `true`이고 비파괴입니다.** Figma 세트 기본값도 `true`입니다. 이름은 Figma 축 그대로이고, 존재 여부라 `has` 접두어가 [CLAUDE.md](../../../apps/biz-ui/CLAUDE.md) boolean 규칙에도 맞습니다.

- **높이가 바뀌지 않습니다.** 고정 띠지의 하단 선이 box-shadow라 레이아웃을 차지하지 않았고, 빼도 32.3 그대로입니다. Figma도 34 → 34입니다.

### API

| prop        | 필수 | 기본값    | 비고                                     |
| ----------- | ---- | --------- | ---------------------------------------- |
| `title`       |      | —         | 굵은 첫 줄. `description`과 **같은 색**, 굵기만 갈림 |
| `description` | ✅   | —         | 안내 문구. 접히고 말줄임하지 않음. **`\n`으로 줄바꿈** |
| `theme`     |      | `primary` | 5종                                       |
| `isSticky`  |      | `false`   | 모양만 바꿈. 고정은 소비 앱이 함          |
| `hasBorder` |      | `true`    | `false`면 테두리 없음. Figma는 고정 띠지에만 있고 인라인도 막지 않음 |
| `onClick`   |      | —         | 주면 배너 전체가 `<button>` + 화살표 노출 |
| `className` |      | —         | `sticky top-0` 등 배치를 얹는 자리        |

### 디자인 확인 필요

| 항목            | 내용                                                                                              |
| --------------- | --------------------------------------------------------------------------------------------------- |
| 테마 색 스케일  | `primary` · `gray`만 100/200이고 나머지는 50/100입니다. 의도인지                                    |
| 상호작용        | `hover` · `pressed` · `focus` 정의가 없습니다. `transition-colors`도 걸지 않았습니다               |
| 스티키 전환 모션 | 폭이 340 → 380으로 벌어지는 순간의 모션 지정이 없습니다. 아래 「결정」대로 DS는 넣지 않았습니다 |
| `base/white`    | 세트 변수에 있는데 쓰이는 자리를 못 찾았습니다. `IconButton` 배경으로 추정                          |
| 스티키 전환 임계값 | 스펙이 [미확정]으로 남겨 둔 항목입니다. 소비 앱이 정해야 합니다                                  |
| 여러 줄일 때 아이콘 정렬 | Figma `2863:17016`은 가운데, 구현은 첫 줄입니다(DOTOLI-318). 가운데가 의도라면 InfoItem과 함께 다시 봅니다 |
| 인라인 테두리 없음 | `isSticky=false` + `hasBorder=false` 심볼이 없습니다. 구현은 막지 않고 배경 + radius 6만 남깁니다(DOTOLI-341). 쓰지 않을 조합이면 알려 주세요 |

### Storybook

`apps/storybook/src/stories/biz-ui/InfoBanner.stories.tsx`, `meta.title`은 `core/biz-ui/Info/InfoBanner`. 데코레이터로 화면 폭과 같은 `w-[380px]`을 걸고, 인라인 스토리는 소비 앱의 좌우 마진 20을 재현합니다.

스토리 7종입니다.

| 스토리   | 보는 것                                                        |
| -------- | -------------------------------------------------------------- |
| `Default` | 컨트롤 패널                                                    |
| `Themes` | 5종 배경 · 테두리 · 아이콘 색                                   |
| `Action` | `onClick` 유무로 화살표와 엘리먼트가 갈리는 것                  |
| `Sticky` | 스크롤 컨테이너 안에서 `className='sticky top-0'`로 실제 고정 — **배치가 소비 앱 몫이라는 계약이 눈에 보이는 자리** |
| `StickyBorder` | 고정 띠지의 테두리 있음 · 없음 · 없음 + 액션(DOTOLI-341) |
| `WithTitle` | `LGN-201` 재현 — **굵은 첫 줄 + `\n`으로 끊은 본문 2줄**. 액션 유무 둘 다 |
| `LongText` | 문구가 접혀도 잘리지 않고 높이가 늘어나는 것. **아이콘이 첫 줄에 남고 캐럿이 가운데에 있는지**도 여기서 봅니다(DOTOLI-318) |

### 검증

Storybook 렌더의 계산값으로 대조했습니다.

| 항목        | 기대 (Figma)                                    | 실측                                                        |
| ----------- | ----------------------------------------------- | ------------------------------------------------------------- |
| padding · gap | `6 / 14` · 4                                  | `6px 14px` · `4px`                                            |
| radius      | `false` 6 · `true` 없음                         | `6px` · `0px`                                                 |
| 테두리      | `false` 4면 1px · `true` 하단 1px               | `inset 0 0 0 1px` · **`inset 0 -1px 0 0`**                    |
| 아이콘      | 15 · `fill` · 테마별 `*/300`                    | 박스 **15 × 20** (DOTOLI-318 전 15 × 15) · `ph-fill` · 5테마 전부 일치 |
| 액션        | `caret-right` 16 · `gray/500` · 폭 24           | 16px · `rgb(138,147,168)` · 박스 **24 × 16**                  |
| 히트 영역   | 액션 있을 때만 4px 확장                          | `::before` inset **-4px** · 실질 40.3 · 시각 32.3 유지        |
| 높이        | 33 (`isSticky` 무관)                            | **32.3** — 인라인 · 스티키 · 액션 유무 4조합 전부 같은 값     |

테마 5종의 배경 · 테두리 · 아이콘 15색이 「실측 스펙」 표와 전부 일치합니다 (`blue-100`/`blue-200`/`blue-300`, `yellow-50`/`yellow-100`/`yellow-300`, …).

**가로 산술이 그대로 닫힙니다** — 340폭에서 `14 + 15 + 4 + 267 + 4 + 24 + 14 = 340`이고 문구 시작이 33으로 Figma와 같습니다.

높이가 Figma보다 0.7 작은 것은 토큰 `line-height`(1.45)와 Figma 텍스트 박스(20)의 차이입니다. **높이를 고정하지 않았으므로 레이아웃에 영향이 없습니다.**

`Sticky` 스토리에서 스크롤 컨테이너를 300 내려도 배너가 상단에 그대로 붙어 있는 것을 확인했습니다 — `position: sticky`가 소비 앱의 `className`에서 오는 계약이 실제로 동작합니다. `Action`은 `onClick` 없을 때 `<div>` · `cursor: auto` · 화살표 없음, 있을 때 `<button type="button">` · `cursor: pointer` · 접근성 이름이 문구 그대로이고 **중첩 버튼이 없는 것**까지 확인했습니다. `LongText`는 3줄에서 높이가 72.89로 늘고 말줄임되지 않습니다.

**DOTOLI-296 검증** — `WithTitle`에서 `title`이 `<strong>` · 14px · weight 700, 본문이 14px · weight 500이고 **색이 둘 다 `rgb(51,60,81)`(`gray/800`)로 같은 것**을 확인했습니다. 래퍼의 `white-space: pre-line`이 두 줄에 모두 상속되고 본문이 `\n`에서 2줄로 갈리며, 배너 높이 `72.890625 = 6 + 3 × 20.296875 + 6`으로 심볼 72와 맞습니다. **회귀도 확인했습니다** — `title`이 없을 때 높이가 `32.296875`로 종전과 같고(래퍼가 높이를 더하지 않음), `flex-1`이 래퍼로 옮겨간 뒤에도 문구 폭이 293(액션 있으면 265)으로 유지됩니다.

**DOTOLI-318 검증** — Storybook 렌더에서 아이콘 박스는 15 × 20이고, 아이콘 세로 중심이 1줄 · 2줄 · 3줄 · `title` 있음 모두 **배너 top에서 16**으로 같습니다(= `6 + 20 / 2`, 문구 첫 줄 중심 `6 + 20.3 / 2 = 16.15`). 캐럿 중심은 1줄 16.15, 2줄 26.3, 3줄 36.45로 매번 배너 높이의 절반과 같아 가운데를 유지합니다. 1줄 배너의 높이는 32.3으로 종전과 같고, 테마 5종과 `Sticky`에서도 같은 값이 나옵니다. 2줄은 스토리가 없어서 `LongText`의 문구를 바꿔 쟀습니다.

**DOTOLI-341 검증.** `StickyBorder`에서 테두리 있는 띠지는 box-shadow `inset 0 -1px 0 0 rgb(209,227,255)`(`blue/200`)이고, `hasBorder={false}` 두 개(액션 없음 `<div>` · 있음 `<button>`)는 `none`입니다. 셋 다 380 × 32.296875 · radius `0px` · 배경 `rgb(235,243,255)` · padding `6px 14px`로 같습니다. 인라인 `hasBorder={false}`(`Default`, `gray`)는 클래스에 `inset-ring`이 없고 box-shadow `none` · radius `6px` · 높이 32.296875로, 켠 쪽(`inset 0 0 0 1px rgb(227,230,238)`)과 높이가 같습니다. 회귀는 `Themes`에서 확인했습니다. 인라인 5테마 모두 `inset 0 0 0 1px` 테마 색 · radius 6 · 32.296875로 종전과 같습니다.
