# BottomTab 구현 기록

`apps/biz-ui/src/components/BottomTab` 구현 기록입니다. 공통 개발 규칙은 [`apps/biz-ui/CLAUDE.md`](../../../apps/biz-ui/CLAUDE.md)를 따르고, 여기에는 이 컴포넌트 고유 사실만 둡니다.

Figma: [BottomTab 섹션](https://www.figma.com/design/IGi6n6Cz0bB54WWlhivIOH/-Design-system--BIZpartner?node-id=75-4565&m=dev) (`75:4565`). 실제 값은 심볼 `75:4576` · `75:4587` · `75:4598`에서 실측했습니다. 정책 프레임은 `524:2`(COM-001)입니다.

## 구현 현황

| 컴포넌트        | 티켓       | 공개 | 설명                                |
| --------------- | ---------- | ---- | ----------------------------------- |
| `BottomTab`     | DOTOLI-249 · 304 · 314 · 370 | ✅   | `<nav>` + 탭 3개. `value` 1축       |
| `BottomTabItem` | DOTOLI-249 · 304 | ❌   | 탭 하나. `next/link` + 아이콘 + 라벨 |

`BottomTabItem`은 배럴에 없어 공개 API가 아닙니다 — 빌드 후 `dist/index.es.js`의 export 목록에 `BottomTab` 하나만 있는 것을 확인했습니다. 소비자가 탭을 직접 조립할 일이 없어서입니다(아래 「결정」 1번).

## Variant 축

| 축      | 값                                        | 출처     |
| ------- | ----------------------------------------- | -------- |
| `value` | `transactionHistory` · `order` · `myInfo` | Figma 축 |

3개가 전부 심볼로 정의돼 있습니다. **상태 축(hover · pressed · disabled)이 없습니다.**

## 실측 스펙

| 항목             | 값                                                                  |
| ---------------- | ------------------------------------------------------------------- |
| 바               | 380 × 61 → **`w-full`**. 380은 모바일 화면 폭이라 고정하지 않습니다 |
| 상단 테두리      | 1px `gray/100` → `border-t border-gray-100` (아래 「결정」 4번)     |
| 배경             | `base/white` → `bg-white`                                           |
| 그림자           | `shadow/shadow-8` → `shadow-8`. 토큰과 정확히 일치                  |
| 하단 여백        | `safe-area-bottom` — 이 유틸을 실제로 쓰는 첫 컴포넌트              |
| 탭               | 126.667 × 60 → `flex-1 h-[60px]`. 380 ÷ 3                           |
| 탭 정렬          | `flex-v-stack-center`                                               |
| 아이콘-라벨 간격 | **-1** → `-mb-px`                                                   |
| 라벨             | `caption` → `text-caption`                                          |

`61 = 상단 테두리 1 + 탭 60`입니다.

### 아이콘

| 탭       | 글리프               | 크기 | 클래스        |
| -------- | -------------------- | ---- | ------------- |
| 거래내역 | `newspaper-clipping` | 26   | `text-[26px]` |
| 주문     | `package`            | 26   | `text-[26px]` |
| 내정보   | `user-circle`        | 28   | `text-[28px]` |

**내정보만 28입니다.** 세 개가 같은 줄에 서는데 하나만 다른 것이라 의도 확인이 필요합니다(아래 「디자인 확인 필요」). 값 자체는 codegen과 노드 메타데이터 양쪽에서 같게 나옵니다.

### 웨이트는 `fill`입니다 — Figma와 일치합니다

`BOTTOM_TAB_ICON_WEIGHT = ICON_WEIGHTS.FILL`. `Icon` 기본값(`bold`)이 아니라 명시합니다.

크기 축(26 · 26 · 28)과 색은 웨이트와 무관합니다.

**좌표 대조만으로는 판정할 수 없습니다 — 여기서 한 번 틀렸습니다.** Figma export의 첫 점 `M20.28 5.09139`를 26px 박스 · 글리프 원점 (24, 16) · 배율 26/256으로 되돌리면 `223.68 · 66.15`인데, **`regular`와 `fill`의 원본 path가 이 첫 점을 공유합니다.** 바깥 실루엣이 같은 글리프라 시작점도 같습니다.

| 웨이트    | 원본 첫 점     | 26px 환산        | Figma export           |
| --------- | -------------- | ---------------- | ---------------------- |
| `regular` | `223.68,66.15` | 20.28 · 5.0934   | 일치 — **가르지 못함** |
| `fill`    | `223.68,66.15` | 20.28 · 5.0934   | 일치 — **가르지 못함** |
| `bold`    | `225.6,62.64`  | 20.4750 · 4.7369 | 불일치                 |

글리프 폭도 같습니다 — 세 아이콘 모두 정확히 208/256 단위(좌우 24 인셋)인데 이건 `regular`·`fill` 공통이고 `bold`만 밀립니다. **즉 첫 점과 바운딩은 `bold`를 걸러낼 뿐입니다.**

**가르는 것은 서브패스 개수입니다.** `fill`은 속을 채워 내부 구획선이 사라지므로 `regular`보다 서브패스가 하나 적습니다.

| 소스                    | `d` 안의 `M`/`m` |
| ----------------------- | ---------------- |
| `regular/package.svg`   | 5                |
| `fill/package-fill.svg` | **4**            |
| Figma export            | **4**            |

**활성 · 비활성은 웨이트가 같습니다.** 같은 아이콘의 두 상태 SVG를 받아 비교하면 `fill` 속성 한 곳만 다르고 path는 바이트 단위로 동일합니다. 화면에서 활성 아이콘이 굵어 보이는 것은 색(`base/black`) 때문입니다 — 「비활성은 외곽선, 활성만 채움」은 흔한 바텀탭 패턴이지만 Figma에 그 축이 없습니다.

> checkbox.md의 `check` 판정(글리프 바운딩 `getBBox()` 비교)은 `regular` ↔ `bold`를 가르는 것이라 이 함정에 걸리지 않습니다. **`regular` ↔ `fill`을 가를 때만 바운딩·시작점이 무력해집니다.**

### 상태별 색

| 상태       | 아이콘       | 라벨         |
| ---------- | ------------ | ------------ |
| `default`  | `gray/400`   | `gray/500`   |
| `selected` | `base/black` | `base/black` |

**비활성에서 아이콘과 라벨의 색이 다릅니다**(`gray/400` ↔ `gray/500`). 컨테이너에 `text-*` 하나를 걸어 상속시킬 수 없어 둘에 따로 겁니다 — 아이콘은 클래스, 라벨은 `Typography`의 `color`라 상태 스타일이 `{ ICON: string; LABEL: ColorVariants }` 형태입니다(`QuantityStepperStateStyles` 선례).

색은 Figma가 내보낸 SVG의 `fill`에서 직접 읽었습니다 — 비활성 `#AEB5C6`(= `gray/400`), 활성 `#101828`(= `base/black`).

## 결정

- **탭 3개를 DS가 들고 있습니다.** plan.md가 이 티켓에서 정하라고 남긴 사안입니다. 정책 COM-001이 **개수 · 순서 · 라벨 · 노출 조건**을 전부 못박고 Figma의 유일한 축도 `value` 하나뿐이라, 소비자가 넘길 것이 남아 있지 않습니다. 목록을 prop으로 열면 정책이 소비 앱마다 복제되고 3개 · 순서 보장이 DS 밖으로 새어 나갑니다.

  라벨 텍스트(`거래내역` · `주문` · `내정보`)와 아이콘 키는 `BOTTOM_TAB_ITEMS` 배열에 있고 **배열 순서가 곧 정책의 탭 순서**입니다. 배열 타입은 `readonly`입니다 — 배럴이 `export * from './constants'`라 이 상수도 공개 API인데, 순서 자체가 정책이라 소비자가 `sort` · `push`로 뒤집을 수 있으면 「DS가 목록을 소유한다」가 타입에서 무너집니다.

  **다만 `readonly`는 한 겹뿐이라 원소의 필드는 아직 열려 있습니다** — `BOTTOM_TAB_ITEMS[0].label = '…'`이 `tsc`를 통과합니다(`push` · `sort`는 막힙니다). 막으려면 `BottomTabItemOption`의 필드에 `readonly`를 붙이거나 `as const satisfies readonly BottomTabItemOption[]`로 선언합니다. 순서만큼 위험하지는 않아 두었고, 정책이 라벨까지 못박는 만큼 함께 잠그는 쪽이 일관됩니다.

- **아이템 데이터와 스타일을 나눠 둡니다.** `BOTTOM_TAB_ITEMS`는 `value` · `label` · `iconKey`만 갖고, 아이콘 크기 클래스는 `BOTTOM_TAB_ITEM_ICON_STYLES: Record<BottomTabValue, string>`에 있습니다. `IconCircle`의 `ICON_CIRCLE_SIZE_STYLES`, `Divider`가 `DIVIDER_ICON_KEYS`(데이터)와 `DIVIDER_ICON_STYLE`(스타일)을 가른 것과 같은 형태이고, 덕분에 공개 타입 `BottomTabItemOption`에 원시 Tailwind 클래스가 새지 않습니다.

  `iconKey`도 재선언하지 않고 `Pick<IconProps, 'iconKey'>`로 가져옵니다 (`IconCircleProps` · `NotificationCardProps` 선례). `@phosphor-icons/core`를 직접 물지 않게 되는 부수 효과가 있습니다.

- **`BOTTOM_TAB_DEFAULT_VALUE`를 내보냅니다.** COM-001의 「주문이 기본 진입 탭」을 DS가 값으로 갖되, 컴포넌트는 제어 전용이라 초기 상태는 소비자가 쥡니다. 상수만 있으면 소비 앱이 `'order'`를 다시 적어 넣지 않아도 됩니다.

- **`next/link` + `hrefs`입니다 (DOTOLI-304) — 파괴적 변경입니다. 처음에는 `<button>` + `onChange`였습니다.**

  **`onChange`는 `onTabSelect`로 개명했습니다 — 이름을 남겨두면 타입이 이관을 못 잡습니다.** 시그니처가 `(value: BottomTabValue) => void`로 같은데 계약만 뒤집혀서(「여기서 라우팅해라」 → 「여기서 라우팅하면 안 된다」), 이름이 그대로였다면 옛 코드 `onChange={(v) => router.replace(TAB_ROUTES[v])}`가 **컴파일도 실행도 되고 `<Link>` 이동과 겹쳐 두 번 이동합니다.** 타입이 잡아 주는 것은 `hrefs` 누락뿐이라 나머지는 이름이 유일한 방어선입니다.

  개명으로 막는다는 판단은 계열 선례를 따른 것입니다 — `BottomActionBar`의 `confirm`·`cancel` → `action`·`subAction`, `InfoBanner`의 `label` → `description`, `BottomSheet`의 `actionOption` → `actionBarOption` 전부 **의미가 갈린 자리에서 이름을 바꿔** 소비 앱이 조용히 깨지지 않게 했습니다. 전환 시점에 소비 앱(`biz-customer-app`)이 아직 이 컴포넌트를 쓰지 않아 실제 이관 대상은 0건이었습니다.

  DOTOLI-249의 근거는 「biz-ui는 서드파티만 의존하는 독립 패키지라 라우터를 물 수 없다」였는데, **그 전제가 사실이 아니었습니다.** 당시 `next`가 optional peerDependency였던 것은 결정이 아니라 DOTOLI-213 스캐폴딩 잔재를 DOTOLI-220이 치우다 남긴 중간 산물이고(계획서의 peerDeps 목록에 `next`가 애초에 없었습니다), 「서드파티만 직접 의존」 원칙이 겨냥하는 것도 라우터가 아니라 `@bbodek/hooks` → `utils` → `internal-ui` 워크스페이스 체인입니다(`plan.md` 「제약」 — 캐럿 `^0.0.x` 릴리즈 데드락). 경위는 [button.md](./button.md) 「Link 계열」.

  DOTOLI-303이 `next`를 **필수 peerDependency**로 들이면서 전제가 사라졌습니다. `as` · `renderItem` 같은 다형 prop을 열지 않는다는 판단은 그대로입니다 — 소비자가 정하는 것은 라우터가 아니라 **경로뿐**입니다.

  **바꿔서 얻은 것은 프리페치와 시맨틱입니다.** App Router의 `<Link>`는 뷰포트에 들어오면 프리페치하는데 BottomTab은 화면에 상주하므로 **탭 3개가 항상 프리페치 대상**입니다. `onChange`에서 `router.replace`를 부르던 방식은 프리페치가 아예 없어 전환마다 서버 왕복이었습니다.

  다만 **「전부 미리 받아둔다」는 아닙니다** — 기본값(`prefetch={null}`)은 정적 라우트만 전량이고 동적 라우트는 `loading.tsx` 경계까지의 부분 프리페치입니다. 탭 3개가 인증된 데이터 화면이면 대부분 후자입니다. 그리고 `<nav>` 안에서 화면을 바꾸는 요소는 링크가 정석이라 스크린리더의 링크 목록에도 이제 잡힙니다 — `aria-current="page"`도 원래 링크 관용입니다.

- **경로는 소비자가 `hrefs`로 넘깁니다.** 탭의 개수 · 순서 · 라벨은 정책 COM-001이 못박아 DS가 갖지만 **URL은 앱 것**입니다. 값 타입을 `LinkProps`에서 가져와 `UrlObject`도 그대로 통과합니다. 처음에는 `Record<BottomTabValue, LinkProps['href']>`라 세 탭이 타입에서 강제됐는데, DOTOLI-370에서 숨긴 탭의 경로를 빼도 되도록 `Partial`로 풀었습니다(아래 `hiddenValues` 항목).

- **`onTabSelect`는 남기되 선택입니다.** 라우팅은 `<Link>`가 하므로 더 이상 필수가 아니지만, 스택 리셋 · 분석 로깅처럼 **이동과 별개로 걸 것**이 있어 통로를 닫지 않았습니다. 눌린 탭의 `value` 하나만 받는 시그니처는 그대로입니다.

  **「재탭 시 최상단 스크롤」은 여기 쓸 일이 없습니다** — App Router의 `<Link>`가 같은 경로로도 소프트 내비게이션을 돌리고 `scroll` 기본값(`true`)이 최상단으로 올립니다. 예전에 이 용례를 근거로 들었던 것은 `<button>`이라 이동 자체가 콜백 안에 있었기 때문입니다.

- **`replace`를 엽니다.** 탭 전환마다 히스토리가 쌓이면 뒤로가기가 화면이 아니라 탭을 되짚는데, **이건 소비 앱의 히스토리 정책이라 DS가 정하지 않습니다**(DOTOLI-249부터 같은 판단). 전에는 소비자가 `router.push`/`replace`를 골라 부르던 자리이고, 지금은 `LinkProps`의 같은 이름 prop이 그 역할을 합니다. 세 탭에 한꺼번에 걸립니다.

  나머지 `LinkProps`(`prefetch` · `scroll` · `as` …)는 열지 않았습니다 — 기본값이 그대로 맞고, 공개는 되돌리기 비대칭이라 필요가 확인될 때 여는 순서로 갑니다.

  **[`LinkCtaButton`](./button.md)이 `LinkProps`를 통째로 스프레드하는 것과 갈리는데, 규칙이 다른 게 아니라 적용 대상이 다릅니다.** 그쪽은 **앵커 하나**를 소비자가 통째로 소유하니 넘기는 값이 곧 그 링크의 속성이고 「네이티브 통로」가 성립합니다. BottomTab은 **앵커가 셋**이라 prop 하나가 세 개에 일괄로 걸립니다 — 그건 통과가 아니라 **DS가 셋을 묶는 결정**이고, 그래서 하나씩 근거를 두고 엽니다. `hrefs`가 값별 `Record`인 것도 같은 이유입니다(경로는 탭마다 달라야 하므로).

- **`role="tablist"`이 아니라 `<nav>` + `aria-current="page"`입니다.** internal-ui의 `Tab` 계열은 `role="tab"` · `aria-selected` · `aria-controls`를 쓰지만 그쪽은 **같은 화면 안에서 패널을 바꾸는 위젯**입니다. BottomTab은 화면 자체를 바꾸는 네비게이션이라 제어할 `tabpanel`이 없고, `role="tab"`을 붙이면 보조기술이 존재하지 않는 패널을 찾습니다.

  이름이 `Tab`으로 겹치는 것은 Figma 심볼명을 따른 결과이고, ARIA 역할과는 무관합니다.

- **상단 테두리는 `border-t`입니다 — `inset-ring`이 아닙니다.** CLAUDE.md 「스타일 규칙」의 근거는 「Figma stroke는 박스를 안 키우는데 CSS border는 키운다」인데, **여기서는 Figma 프레임 61px 자체가 stroke를 포함한 값**입니다(탭 60 + 테두리 1). `inset-ring`으로 그리면 60px이 되어 오히려 실측과 어긋납니다 — `ItemCheckbox`가 `border`를 쓴 것과 같은 사례입니다.

  덧붙여 `inset-ring`은 네 변에 다 그려져 한 변만 필요한 이 자리에 맞지 않고, `box-shadow` 기반이라 `shadow-8`과 자리를 다툽니다.

- **`aria-label`은 상수입니다(`주요 메뉴`). prop으로 열지 않습니다.** 라벨 텍스트가 이미 DS 소유라 네비게이션 이름만 소비자에게 넘길 이유가 없고, 앱당 하나뿐인 컴포넌트라 구분할 대상도 없습니다. 「소비자가 매번 기억하고 정해야 하는 스위치는 만들지 않습니다」(CLAUDE.md)를 따른 것입니다.

- **위치를 스스로 잡지 않습니다.** `fixed bottom-0`을 넣지 않고 `w-full`까지만 책임집니다 — `FloatingPill`도 그림자만 갖고 위치는 쓰는 쪽이 정합니다. 화면 레이아웃(스크롤 영역과의 관계 · 키보드 회피)은 소비 앱마다 갈립니다.

- **root `ref`를 엽니다 (DOTOLI-314).** 바로 위 항목의 뒷면입니다 — 위치를 소비 앱이 정하니 **높이도 소비 앱이 재야** 합니다. 계기와 구현 형태, 래퍼 우회가 왜 대안이 아닌지는 [bottom-action-bar.md](./bottom-action-bar.md) 「DOTOLI-314」에 있습니다. 여기 고유한 것은 제네릭 인자뿐입니다 — root가 `<nav>`라 `RefAttributes<HTMLElement>`이고, 기존 `Pick<HTMLAttributes<HTMLElement>, 'className'>`과 같은 인자입니다.

  **잰 값에는 safe area가 들어 있습니다.** `safe-area-bottom`이 이 요소의 `padding-bottom`이라 `getBoundingClientRect().height`가 61이 아니라 `61 + env(safe-area-inset-bottom)`으로 나옵니다(데스크톱에서 61, 홈 인디케이터가 있는 기기에서 95). `--toast-offset`에 넣을 때는 한 번 빼야 합니다([toast.md](./toast.md) 「결정」).

- **히트 영역을 확장하지 않습니다.** 탭 하나가 126 × 60이라 `touch-target`(44px) 기준을 이미 넘고, Figma에 확장 주석도 없습니다(CLAUDE.md 「히트 영역 확장」).

- **첫 탭의 `rounded-tl-[70px]`을 옮기지 않았습니다.** codegen에 세 심볼 모두 같은 값이 나오지만, 탭에는 배경이 없고(배경은 바 컨테이너에 있음) 반경이 걸릴 표면 자체가 없어 **렌더 결과에 아무 영향이 없습니다.** Figma 잔재로 보고 버렸습니다.

- **`hiddenValues`로 탭을 숨길 수 있습니다 (DOTOLI-370, 12/03 사용자 결정).** 고객앱이 당분간 「주문 · 내정보」 두 탭으로 가고 거래내역은 ver2 개발 범위라서 엽니다. 근거는 고객앱 v2 시안 「V1-4 주문 메인 · 탭바 2개안 (주문 · 내정보, 거래내역 뺌)」(`1XFNe18voQAN71SyqCl4qV` `830:129`)의 인스턴스 `830:162`로, DS 심볼에서 거래내역 탭 레이어만 숨기고 남은 두 탭이 `flex-1`로 폭을 반씩 나눕니다. 그래서 목록 자체를 prop으로 여는 대신 「DS 목록에서 뺄 값」만 받습니다. 순서 · 라벨 · 아이콘은 계속 DS가 갖고, ver2에서 거래내역을 켤 때는 앱이 이 값만 지우면 됩니다.

  **COM-001의 「3개 탭 고정」과 어긋납니다.** 정책 문구 갱신은 아래 「디자인 확인 필요」에 올렸습니다.

  **타입은 단순하게 두었습니다(사용자 결정).** `hrefs`만 `Partial`로 풀었고 `value` · `onTabSelect`는 여전히 `BottomTabValue` 전체를 받습니다. 숨긴 값 기준 제네릭으로 `hrefs` · `value`를 좁히는 안도 검토했지만 접었습니다. 그 대가로 **보이는 탭의 경로를 빠뜨려도 타입이 잡지 못하고**, 그 탭은 그리지 않습니다(`Link`에 `href` 없이 넘길 수 없어 둔 방어). 숨긴 값을 `value`로 넘기면 선택된 탭이 하나도 없는 바가 됩니다.

## API

| prop        | 필수 | 기본값 | 비고                                                   |
| ----------- | ---- | ------ | ------------------------------------------------------ |
| `value`     | ✅   | —      | 제어 전용. 현재 탭                                     |
| `hrefs`     | ✅   | —      | `Partial<Record<BottomTabValue, LinkProps['href']>>`. 경로가 없는 탭은 그리지 않음 |
| `hiddenValues` |   | —      | `readonly BottomTabValue[]`. 그리지 않을 탭 (DOTOLI-370) |
| `replace`   |      | `false` | `LinkProps` 기본값(= push). 세 탭에 함께 걸림           |
| `onTabSelect` |    | —      | `(value: BottomTabValue) => void`. 부수효과용            |
| `className` |      | —      | `<nav>`에 적용                                          |
| `ref`       |      | —      | `<nav>`에 연결. 높이 실측용                             |

내보내는 상수는 `BOTTOM_TAB_VALUES` · `BOTTOM_TAB_DEFAULT_VALUE` · `BOTTOM_TAB_STATES` · `BOTTOM_TAB_ITEMS`와 스타일 상수들입니다.

**`onTabSelect`는 눌린 탭의 `value` 하나만 받습니다.** 이벤트 객체가 아닙니다(`QuantityStepper`의 `onChange: (value: number) => void`와 같은 형태). **이미 선택된 탭을 다시 눌러도 호출됩니다** — 필요 없으면 소비자가 `value === next`로 걸러냅니다. **이동 자체는 `<Link>`가 하므로 여기서 라우팅을 부르면 두 번 이동합니다.**

**수식 클릭(Cmd/Ctrl+클릭 · 중클릭)에서는 이동 없이 발화합니다.** 새 탭으로 열리면서 현재 화면에만 콜백이 걸리는 형태인데, `<button>` 시절에는 「발화 = 전환」이라 갈릴 일이 없던 자리입니다. 모바일 WebView 타깃이라 실무 영향은 없다고 보고 막지 않았습니다 — 부수효과가 전환을 전제한다면 소비자가 `e.metaKey`를 볼 수 있어야 하므로, 그때는 이벤트 객체를 넘기는 형태를 다시 검토합니다.

### `value`는 URL에서 파생시킵니다 — `useState`로 들지 않습니다

탭 3개가 각각 화면이라 **진짜 상태는 URL**입니다. **이동은 `<Link>`가 하지만 하이라이트는 그대로 소비자가 넘깁니다** — DS는 현재 경로를 모르고, `hrefs`와 `pathname`을 대조하는 규칙(정확 일치인지 접두어 일치인지, 하위 경로를 어느 탭에 붙일지)이 앱마다 갈리기 때문입니다.

```tsx
const pathname = usePathname();

<BottomTab hrefs={TAB_HREFS} value={resolveTabFromPath(pathname)} replace />;
```

`useState`로 들면 **화면과 탭 하이라이트가 갈립니다.**

| 상황                         | `useState`일 때                          |
| ---------------------------- | ---------------------------------------- |
| 안드로이드 물리 뒤로가기     | 화면만 돌아가고 하이라이트는 그대로 남음 |
| 딥링크 · 푸시로 특정 탭 진입 | 기본값 탭에 하이라이트가 켜져 있음       |
| 새로고침                     | 화면과 탭이 어긋남                       |

COM-007이 물리 뒤로가기를 명시적으로 다루는 앱이라 첫 번째는 실제로 납니다.

**`replace`를 켜는 이유**는 탭 전환마다 히스토리가 쌓이면 뒤로가기가 화면이 아니라 탭을 되짚기 때문입니다. 다만 이건 소비 앱의 히스토리 정책이라 DS가 정하지 않고 prop으로만 열어 둡니다(기본값은 Next 기본인 push).

**`BOTTOM_TAB_DEFAULT_VALUE`는 초기 상태가 아니라 폴백입니다.** COM-001의 「주문이 기본 진입 탭」을 값으로 들고 있는 상수라, `resolveTabFromPath`가 어느 탭에도 속하지 않는 경로를 만났을 때 쓰라고 내보낸 것입니다.

> 스토리의 `Interactive`는 `useState`를 `onTabSelect`에 물려 씁니다. Storybook에는 실제 URL이 없어 하이라이트를 움직일 다른 방법이 없어서인데, **`onTabSelect`는 부수효과 통로지 라우팅 통로가 아니므로 앱에서 따라 쓸 형태가 아닙니다.** 그때는 `useState`에 타입 인자를 반드시 줍니다 — `BOTTOM_TAB_DEFAULT_VALUE`가 `as const`에서 나와 타입이 `'order'` 리터럴이라, 생략하면 setter가 `'order'`만 받고 다른 탭을 누르는 순간 타입 에러가 납니다. **ESLint는 잡지 못합니다**(`tsc --noEmit`에서만 드러남).

## internal-ui와 갈린 지점

`apps/internal-ui`에 `Tab` 계열(`Tabs` · `TabList` · `Tab` · `TabPanel` · `TabIndicator` · `TabNumber`)이 있지만 **성격이 다릅니다** — 그쪽은 소비자가 탭을 children으로 조립하고 패널을 전환하는 compound 위젯이고, 이쪽은 목록이 고정된 네비게이션입니다. 구조를 옮길 대상이 아니라 대조만 했습니다.

| 항목                     | internal-ui `Tab`                | biz-ui `BottomTab`       | 갈린 이유                 |
| ------------------------ | -------------------------------- | ------------------------ | ------------------------- |
| 조립                     | children (compound + context)    | DS가 목록 소유           | 정책 COM-001              |
| ARIA                     | `role="tab"` · `aria-selected`   | `<nav>` · `aria-current` | 패널이 없음               |
| 키보드                   | `tabIndex` 롤링 + 방향키         | 기본 탭 순서             | 링크형 네비게이션         |
| 인디케이터               | `TabIndicator` (밑줄 애니메이션) | 없음                     | Figma에 없음              |
| `variant`·`size`·`theme` | 있음                             | 없음                     | Figma에 축이 `value` 하나 |
| `disabled`               | 있음                             | 없음                     | COM-001이 상시 노출 명시  |

**`disabled`를 넣지 않은 근거가 정책에 명시돼 있습니다** — 「운영중지 · 해지 상태에서도 노출을 유지한다」라서, 상태에 따라 탭을 잠그는 축이 애초에 없습니다.

## 디자인 확인 필요

| 항목             | 내용                                                                                                                                          |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 그림자 방향      | `shadow/shadow-8`은 **아래로 4px** 떨어집니다. 화면 하단에 고정되는 컴포넌트라 화면 밖으로 나가 보이지 않습니다. 위로 향하는 값이 맞는지      |
| 아이콘 26 vs 28  | 내정보(`user-circle`)만 28입니다. 같은 줄에 서는 세 아이콘 중 하나만 다른 것이 의도인지                                                       |
| 아이콘-라벨 -1px | 간격이 **음수(-1)**입니다. 라벨이 아이콘 박스를 1px 파고듭니다. 0이 의도였는지                                                                |
| 세로 정렬        | Figma는 탭 60px 안에서 위 7.5 · 아래 9.5로 비대칭입니다. `justify-center`로 구현해 렌더는 **7.5 · 7.5**라 위쪽은 일치하고 아래만 2px 짧습니다 |
| 상호작용 상태    | hover · pressed 정의가 없습니다. `transition-colors`만 걸었고(CLAUDE.md 「폼 컨트롤 공통」 8) 눌린 시각은 없습니다                            |
| 포커스           | 포커스 링 정의가 없습니다. `<a href>`라 브라우저 기본 링이 뜹니다 — 지정된 시각이 필요한지                                                    |
| COM-001 3개 고정 | 정책 `524:4`는 「3개 탭 고정」인데 고객앱은 ver2 전까지 거래내역을 숨깁니다(DOTOLI-370 `hiddenValues`). 정책 문구를 「거래내역은 ver2부터 노출」로 고칠지 |
| 배지 · 알림 점   | 탭에 미확인 개수를 표시하는 형태가 없습니다. 알림이 붙는 자리가 생길지                                                                        |

라벨 길이는 **확인 완료**입니다 — 320px 폭에서 탭이 106.66px인데 가장 긴 `내정보`가 31px이라 줄바꿈이 나지 않습니다.

## Storybook

`apps/storybook/src/stories/biz-ui/BottomTab.stories.tsx`, `meta.title`은 `core/biz-ui/BottomTab`. 스토리 4종입니다.

- `Default` — 컨트롤 패널용. 값은 컨트롤로 바꾸고, 탭을 누르면 `onTabSelect: { action: 'tabSelect' }`로 Actions 패널에 넘어간 값이 찍힙니다. **`BOTTOM_TAB_ITEMS` 배열과 핸들러 배선이 맞는지 여기서 보입니다** — `Checkbox`처럼 빈 함수를 두지 않은 것은 페이로드가 3개 중 하나인 값이라 로그가 검증이 되기 때문이고, `QuantityStepper` · `OrderInputCard` 선례를 따랐습니다
- `Interactive` — `useState`로 실제 전환
- `States` — Figma 문서 프레임과 같은 배치로 `value` 3종
- `HiddenTransactionHistory` — `hiddenValues`에 거래내역을 넣은 두 탭 바. 고객앱 v2 시안 `830:162`와 같은 모양 (DOTOLI-370)

바가 `w-full`이라 스토리에서는 `DOCUMENT_FRAME_WIDTH = 'w-[380px]'`로 감쌉니다. **340(컨텐츠 폭)이 아니라 380(화면 폭)입니다** — 바는 좌우 여백 없이 화면 끝까지 갑니다.

**경로는 `TAB_HREFS` 상수 하나를 세 스토리가 공유합니다** (DOTOLI-304). `hrefs`가 필수라 스토리마다 인라인으로 적으면 세 벌이 되고, 하나만 고쳐도 안 드러납니다. `argTypes`에는 `hrefs` 타입을 `table.type.summary`로 박아 Docs 표에 보이게 했습니다 (`BottomActionBar` · `Calendar` 선례). DOTOLI-370부터 `Partial<Record<BottomTabValue, LinkProps['href']>>`입니다.

> Storybook에서 확인할 때는 **개발 서버를 재시작해야 합니다** (CLAUDE.md 「검증」).

## 검증

Storybook 렌더의 계산값으로 대조했습니다. `States` 스토리의 바 3개 · 탭 9개 전수입니다.

| 항목               | 기대                         | 실측                                                     |
| ------------------ | ---------------------------- | -------------------------------------------------------- |
| 바                 | 61px (테두리 1 + 탭 60)      | 380 × 61                                                 |
| 탭 폭              | 380 ÷ 3                      | 126.66 · 126.67 · 126.66                                 |
| 상단 테두리        | 1px `gray/100`               | `1px rgb(240,242,247)`                                   |
| 배경 · 그림자      | `white` · `shadow-8`         | `rgb(255,255,255)` · `rgba(51,60,81,.12) 0 4px 8px`      |
| 아이콘 `font-size` | 26 · 26 · 28                 | 26 · 26 · 28                                             |
| 아이콘 웨이트      | `fill`                       | `Phosphor-Fill` · 클래스 `ph-fill`                       |
| 아이콘 색          | `gray/400` → `base/black`    | `rgb(174,181,198)` → `rgb(16,24,40)`                     |
| 라벨               | `caption`                    | 12px / 600                                               |
| 라벨 색            | `gray/500` → `base/black`    | `rgb(138,147,168)` → `rgb(16,24,40)`                     |
| 아이콘-라벨 간격   | -1                           | `margin-bottom: -1px`                                    |
| `safe-area-bottom` | env=0인 데스크톱에서 61 유지 | `padding-bottom: 0px`, 바 61px                           |
| `aria-current`     | 바마다 1개                   | 바마다 정확히 1개                                        |
| 전환               | 클릭 시 이동                 | `order` → 내정보 클릭 → `aria-current`가 3번 탭으로 이동 |

### DOTOLI-304 전환 후 재실측

**시각은 하나도 바뀌지 않았습니다** — 위 표의 값이 전부 그대로 나옵니다. 요소만 갈렸습니다.

| 항목      | 기대                            | 실측                                                        |
| --------- | ------------------------------- | ----------------------------------------------------------- |
| 요소      | `<a>` 3개 · `<button>` 0개      | `a` 3 · `button` 0                                            |
| `href`    | `hrefs`가 값별로 꽂힘           | `/transaction-history` · `/order` · `/my-info`                |
| 바 · 탭   | 380 × 61 · 탭 60px              | 380 × 61 · 126.664 / 126.672 / 126.664 × 60                   |
| 색 · 크기 | 전환 전과 동일                  | 아이콘 26 · 26 · 28 `Phosphor-Fill`, `rgb(174,181,198)` → `rgb(16,24,40)`, 라벨 `rgb(138,147,168)` → `rgb(16,24,40)` |
| `onTabSelect` | 눌린 탭 값으로 호출됨       | `Interactive`에서 3번 탭 클릭 → `aria-current` 이동           |

빌드 · 린트 · `tsc --noEmit`(스토리 포함) 통과, `dist` 공개 API는 `BottomTab` 하나입니다.

**아이콘 웨이트는 `getBBox()`로 재지 않습니다.** Phosphor는 아이콘 폰트라 글리프가 `::before`의 문자로 렌더되고 SVG 노드가 없어 `getBBox()`가 아예 없습니다. 렌더 쪽 판정은 `font-family`가 갈리는 것으로 합니다 — `regular`는 `Phosphor`, `bold`는 `Phosphor-Bold`, `fill`은 `Phosphor-Fill`입니다. 9개 아이콘 전부 `Phosphor-Fill`(클래스 `ph-fill`)로 확인했습니다.
