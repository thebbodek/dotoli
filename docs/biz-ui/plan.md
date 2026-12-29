# biz-ui (뽀득 비즈파트너) 디자인시스템 환경 세팅 — 개발 계획

## 개요

뽀득 비즈파트너용 신규 디자인시스템 `@bbodek/biz-ui`를 dotoli 모노레포에 추가하기 위한 환경 세팅 계획입니다. 컴포넌트 구현 이전의 **패키지 스캐폴딩 · 스타일 레이어 · 디렉토리 구조 · Storybook 연동**까지를 범위로 합니다.

비즈파트너는 모바일 웹 기반 앱이며, React Native는 푸시알림 등 네이티브 기능에만 부분적으로 사용됩니다. RN 셸은 별도 레포에서 관리하므로 dotoli에는 **웹 전용 DS**만 추가하되, 화면이 WebView 안에서 렌더링되는 점을 고려해 safe-area · dvh · 터치 타겟 등 모바일 웹 제약을 스타일 베이스에 처음부터 반영합니다.

기존 `@bbodek/internal-ui`는 어드민(데스크톱) 타깃이라 톤앤매너와 디바이스 가정이 다릅니다. 결합 시 서로 제약이 되므로 **완전 독립 패키지**로 갑니다.

Figma:

- [Color](https://www.figma.com/design/IGi6n6Cz0bB54WWlhivIOH/-Design-system--BIZpartner?node-id=2-397&m=dev) (`2:397`)
- [Typography](https://www.figma.com/design/IGi6n6Cz0bB54WWlhivIOH/-Design-system--BIZpartner?node-id=78-2&m=dev) (`78:2`)

환경 세팅 시점 기준으로 Radius · Shadow · Breakpoint · Container는 Figma에 정의되어 있지 않았습니다 (당시 파일 내 페이지가 `Color/Typography` 하나뿐).

이후 컴포넌트 페이지가 추가되면서 [Button](https://www.figma.com/design/IGi6n6Cz0bB54WWlhivIOH/-Design-system--BIZpartner?node-id=46-148&m=dev) (`46:148`) 섹션이 생겼고, 여기서 `corner radius/999` 변수가 확인됩니다. 다만 radius **스케일** 전체가 정의된 것은 아니라 토큰화는 스케일 확정 후로 미룹니다.

### 확정 사항

| 항목             | 결정                                              |
| ---------------- | ------------------------------------------------- |
| 위치 / 패키지명  | `apps/biz-ui` / `@bbodek/biz-ui` (npm 배포)       |
| internal-ui 관계 | 완전 독립. `@bbodek/*` 워크스페이스 의존 없음     |
| RN               | 별도 레포. dotoli는 웹 DS만                       |
| Storybook        | 기존 `apps/storybook`에 `core/biz-ui/*` 트리 추가 |
| 디자인 토큰      | Figma에서 신규 정의                               |
| 토큰 prefix      | 없음. `--color-blue-500` / `text-body` 형태       |

### 제약

- biz-ui는 서드파티(`clsx`, `es-toolkit`, `@phosphor-icons/*`, `pretendard`, `dayjs`)만 직접 의존합니다. `dayjs`는 DOTOLI-273에서 추가됐습니다 — [`components/calendar.md`](./components/calendar.md) 「결정」. 처음 이렇게 정한 근거는 `@bbodek/hooks` → `@bbodek/utils` → `@bbodek/internal-ui` 의존 체인이었습니다(hooks 하나만 물려도 internal-ui 전체가 딸려옴). **이 체인은 utils 의 internal-ui 의존을 걷어내면서 끊겼습니다.** `toast` · `Toaster`는 internal-ui로 옮겼고, `highlightText`는 문자열을 나누는 `splitHighlightText`만 utils에 남기고 Typography로 그리는 부분을 internal-ui로 옮겼습니다.
- 0.0.x 캐럿 함정은 남아 있습니다. `^0.0.115`는 0.0.x 대역에서 정확히 `0.0.115`만 매칭하고, internal-ui가 hooks · utils를 `workspace:*`로 물어 배포 때 정확한 버전으로 고정됩니다. dotoli 패키지를 하나라도 의존하면 함께 올려야 하는 묶음에 들어가고 이것이 릴리즈 데드락의 원인이었으므로, 체인이 끊긴 뒤에도 biz-ui는 서드파티만 의존하는 규칙을 그대로 둡니다.
- `.githooks/post-commit`이 `apps/*` 변경마다 patch changeset을 자동 생성하고, main 머지 즉시 `changeset publish`가 실행됩니다. 스캐폴딩 커밋 하나만으로도 실제 npm publish가 시도되므로 **패키지명·토큰 권한을 사전에 확보**해야 합니다.

---

## 디렉토리 구조

```
apps/biz-ui/
├── .gitignore
├── .npmignore
├── LICENSE
├── README.md               # 설치 · Tailwind 연결 · peerDeps 안내 (npm 소비자용)
├── eslint.config.mjs       # @bbodek/eslint-config 래퍼
├── next.config.ts
├── package.json
├── rollup.config.mjs       # @dotoli/rollup-config의 createRollupConfig
├── tailwind.config.js      # content 글롭 shim
├── tsconfig.json           # @dotoli/typescript-config + paths "@/*"
├── tsconfig.build.json
└── src/
    ├── index.ts                    # export * from '@/components'; export * from '@/variants';
    ├── components/
    │   ├── index.ts                # 디렉토리별 명시적 배럴
    │   └── shared/                 # 컴포넌트 간 공용 조각
    ├── variants/                   # 토큰의 TS 미러
    │   ├── color/ container/ radius/ shadow/ typography/
    │   └── index.ts
    └── styles/
        ├── globals.css             # exports "./styles" 진입점
        ├── base.css                # @layer base 리셋
        ├── theme.css               # @theme { --color-*, --text-*, ... }
        ├── safelist.css            # @source inline(...) 동적 클래스 보존
        └── utilities.css           # @utility *
```

컴포넌트 단위 구조 (internal-ui + `.frontend-rules` 컨벤션):

```
src/components/Button/
├── Button.tsx              # 화살표 함수 const + export default
├── index.ts                # export { default as Button } from './Button'; export * from './types';
├── types/index.ts
├── constants/index.ts      # 필요 시에만
├── hooks/[group]/          # 필요 시에만. useEffect는 effects/useXxxEffect.ts
└── utils/                  # 필요 시에만
```

- 서브 컴포넌트가 **생기는 시점에만** 폴더로 승격합니다. 처음부터 폴더로 만들지 않습니다.
- `.tsx` 안에 타입/상수/유틸/훅을 직접 선언하지 않고 분리 후 import 합니다.
- 내부 import는 상대경로 대신 `@/` 절대경로 풀패스를 사용합니다.

Storybook:

```
apps/storybook/src/stories/biz-ui/
├── Colors.mdx                  # meta.title: 'core/biz-ui/Colors'
└── <Component>.stories.tsx     # meta.title: 'core/biz-ui/<Name>'
```

타이포그래피는 별도 페이지를 두지 않습니다. internal-ui도 컴포넌트 스토리(`Typography.stories.tsx`)로만 다루며, biz-ui는 Typography 컴포넌트가 생길 때 같은 방식으로 붙입니다.

---

## Tasks

### biz-ui 환경 세팅

- [x] DOTOLI-213 biz-ui 패키지 생성 및 빌드 환경 구성
- [x] DOTOLI-214 biz-ui 스타일 레이어 및 디자인 토큰 구성 (color · typography까지. radius/breakpoint/container는 Figma 정의 대기. shadow는 DOTOLI-223에서 `--shadow-20` 추가)
- [x] DOTOLI-215 biz-ui Storybook 연동 및 문서화

### biz-ui 컴포넌트

- [x] DOTOLI-217 biz-ui 토큰 프리픽스 제거 및 컴포넌트 컨벤션 문서화
- [x] DOTOLI-218 biz-ui 기반 프리미티브 컴포넌트 구현 (Icon · Typography · Flex)
- [x] DOTOLI-219 biz-ui CtaButton 구현
- [x] DOTOLI-222 biz-ui Filter 구현
- [x] DOTOLI-223 biz-ui FloatingPill 구현
- [x] DOTOLI-224 biz-ui IconButton 구현
- [x] DOTOLI-226 biz-ui InputField 구현
- [x] DOTOLI-227 biz-ui TextArea 구현 (+ shadow · radius 토큰 스케일)
- [x] DOTOLI-228 biz-ui Badge 구현

### biz-ui Order 컴포넌트

- [x] DOTOLI-229 biz-ui OrderBoxCell 구현
- [x] DOTOLI-230 biz-ui OrderBox 구현
- [x] DOTOLI-231 biz-ui OrderDateInfo 구현
- [x] DOTOLI-232 biz-ui QuantityStepper 구현
- [x] DOTOLI-233 biz-ui OrderInputCard 구현

### biz-ui Info 컴포넌트

- [x] DOTOLI-234 biz-ui IconCircle 구현 (+ `--color-black` 토큰)
- [x] DOTOLI-235 biz-ui Divider 구현
- [x] DOTOLI-236 biz-ui InfoField 구현
- [x] DOTOLI-237 biz-ui InfoItem 구현
- [x] DOTOLI-238 biz-ui NotificationCard 구현

### biz-ui 오버레이 계열

- [x] DOTOLI-239 biz-ui 공통 Overlay 구현 (+ `Portal` · `--color-dim` · `--animate-*`)
- [x] DOTOLI-265 biz-ui ConfirmModal 구현 (+ `Overlay`에 ESC · 초기 포커스 추가)
- [x] DOTOLI-270 biz-ui BottomSheet 구현 (`Overlay`에 더한 것 없음 · `overlay-kit` 미도입 확정)

### biz-ui 폼 컨트롤

- [x] DOTOLI-241 biz-ui Checkbox 구현
- [x] DOTOLI-242 biz-ui ItemCheckbox 구현 (+ `CheckboxBase` · `CheckboxIcon` 분리)
- [x] DOTOLI-243 biz-ui Toggle 구현
- [x] DOTOLI-244 biz-ui ToggleListItem 구현 (+ `ToggleBase` · `ToggleTrack` 분리)
- [x] DOTOLI-245 biz-ui Chip 구현
- [x] DOTOLI-246 biz-ui SelectionItem 구현
- [x] DOTOLI-247 biz-ui SearchInput 구현

### biz-ui 리스트 · 네비게이션

- [x] DOTOLI-248 biz-ui NavigationListItem 구현
- [x] DOTOLI-249 biz-ui BottomTab 구현
- [x] DOTOLI-250 biz-ui HeaderBar 구현

### biz-ui 태그 · 메뉴

- [x] DOTOLI-257 biz-ui Tag 구현
- [x] DOTOLI-258 biz-ui MenuItem 구현

### biz-ui 알림

- [x] DOTOLI-259 biz-ui Notification 구현 (+ `CtaButton` `text`/`sm` gap 2px 수정)

### biz-ui 배너

- [x] DOTOLI-260 biz-ui InfoBanner 구현
- [x] DOTOLI-261 biz-ui StatusAlertBanner 구현

### biz-ui 접기

- [x] DOTOLI-262 biz-ui CollapseButton 구현
- [x] DOTOLI-263 biz-ui FaqAccordion 구현 (+ `FaqAccordionList`)
- [x] DOTOLI-264 biz-ui OrderNotiCollapse 구현

### biz-ui 토스트

- [x] DOTOLI-266 biz-ui Toast 구현 (+ `IconCircle` `iconClassName` · `--animate-toast`)
- [x] DOTOLI-267 biz-ui FeedbackToast 구현
- [x] DOTOLI-268 biz-ui toast 유틸 구현 (+ `Toaster` · `--animate-toast-out`)

### biz-ui 하단 액션

- [x] DOTOLI-269 biz-ui BottomActionBar 구현 (두 DS 통틀어 첫 그라디언트)

### biz-ui 캘린더

- [x] DOTOLI-271 biz-ui CalendarDayButton 구현 (계열 `Calendar/` 그룹 신규)
- [x] DOTOLI-272 biz-ui StickyCalendar 구현 (격자가 아니라 격자 위 머리 — 연도 이동 · 요일 헤더)
- [x] DOTOLI-273 biz-ui Calendar 구현 (+ `Calendar/shared/` · **`dayjs` 의존성 추가**)
- [x] DOTOLI-274 biz-ui CalendarBottomSheet 구현 (`BottomSheet` + `StickyCalendar` + `Calendar` 조립)
- [x] DOTOLI-275 biz-ui DateBottomSheet 구현 (`type` 2종 · `Chip` 단일 선택 · 제어 전용 + DOTOLI-271 `aria-label` 후속)

### biz-ui 후속 수정

- [x] DOTOLI-256 biz-ui CtaButton 아이콘 색 분리
- [x] DOTOLI-277 biz-ui BottomActionBar text CTA 개방 (`variant`·`theme`·`size`·아이콘 + `confirm`·`cancel` → `action`·`subAction`, 시트 `actionOption` → `actionBarOption` 개명)
- [x] DOTOLI-284 biz-ui QuantityStepper `value` `number | null` — 미주문(`null`)과 의도적 0 주문(`0`) 구분. 스토리북 테스트 인프라 제거 동반
- [x] DOTOLI-285 biz-ui Toast 개방 — `message` 줄바꿈 · `theme` 6종 · `theme` 연동 `highlight`
- [x] DOTOLI-286 biz-ui DateBottomSheet `Linked` 스토리 재진입 깜빡임 제거 (시트 하나를 유지한 채 뷰 교체 · 스토리 전용)
- [x] DOTOLI-287 biz-ui BottomActionBar `isPending` 개방 (`disabled`는 COM-005대로 계속 막음) + `Variants`·`Sticky` 스토리 중복 정리
- [x] DOTOLI-306 biz-ui LinkNavigationListItem 추가 (계열 승격 · 시각은 `shared`가 소유 · 버튼판은 시트 트리거로 유지)
- [x] DOTOLI-288 biz-ui OrderBox 빈 상태 개방 — `emptyLabel` 개방. `inverse`는 스타일 미수령으로 빠졌고 DOTOLI-317이 받았습니다
- [x] DOTOLI-289 biz-ui PageBody 구현 (`variant` 7종 · 페이지 세로 구획 · `stickyTop`은 DS가 `sticky` 부착)
- [x] DOTOLI-296 biz-ui InfoBanner `title` 추가 + `label` → `description` 개명 (굵은 첫 줄 · 색 동일 · `\n` 줄바꿈)
- [x] DOTOLI-297 biz-ui Toast · NotificationCard 강조부를 `ReactNode`로 (`message`·`title` 개방 · **`highlight` 제거** · `[&_strong]:`로 색은 DS 소유)
- [x] DOTOLI-295 biz-ui ActionChip 구현 + Chip 계열 승격 (`Chip/shared`로 알약 공유 · `state`는 prop이 아니라 `:active`)
- [x] DOTOLI-303 biz-ui LinkCtaButton · LinkIconButton 추가 (`next` 필수 peerDependency 도입 · 시각은 버튼판과 동일한 생성기)
- [x] DOTOLI-304 biz-ui BottomTab 링크 전환 (`onChange` 필수 → `hrefs` 필수 · `onChange` → `onTabSelect` 개명 · `replace` 개방 · 시각 무변화)
- [x] DOTOLI-307 biz-ui HeaderBar `titleAs` 개방 + 진행 바를 flow 밖으로 (헤더 54px 유지 · 비파괴)
- [x] DOTOLI-310 biz-ui HeaderBar 접근성 보완 (타이틀 버튼 `aria-haspopup` · `aria-expanded` · 알림 버튼 이름 분기 · `NotificationCard` 장식 점 `aria-hidden`)
- [x] DOTOLI-311 biz-ui ActionSelectionItem 추가 (계열 승격 · 즉시 실행 목록은 버튼판 · radio판에 `onClick`을 열지 않음)
- [x] DOTOLI-312 biz-ui HeaderBar 알림 벨 링크 전환 (`onNotificationClick` → `notificationHref` · `HeaderBarNotificationLink`로 개명 · 시각 무변화)
- [x] DOTOLI-314 biz-ui BottomTab · BottomActionBar root `ref` 추가 (토스트 오프셋 실측용 · optional이라 비파괴)
- [x] DOTOLI-315 biz-ui NotificationCard 이력 행 보조 정보 행으로 일반화 (`history` → `meta` 개명 · 뒤 조각 optional · 구분선 조건부. 파괴적 변경이나 소비 앱 실사용 0건)
- [x] DOTOLI-316 biz-ui HeaderBar · StickyCalendar 캐럿 `fill` 정정 + 타이틀 히트 영역 확장 (웨이트 판정은 bbox가 아니라 path 모양 · 시각은 0.4px 차이)
- [x] DOTOLI-317 biz-ui OrderBox `inverse` variant 추가 (`tone` 축을 열지 않고 네 번째 값 · 빈 상태 배경이 variant를 타게 됨 · 채워진 상태는 배경 없고 상단 라인·블러는 소비 앱 몫. API는 비파괴, 내부 상수 두 개의 모양은 바뀜)
- [x] DOTOLI-318 biz-ui InfoBanner 아이콘 첫 줄 정렬 (Figma는 가운데지만 InfoItem 결정에 맞춤 · 캐럿은 가운데 유지 · 한 줄은 0.15px 차이)
- [x] DOTOLI-319 biz-ui OrderBoxCell 폭 수정 (OrderBox를 `grid-cols-3`으로 · 셀은 항상 1/3 · Figma 컴포넌트의 `min-w`·`max-w`를 버림 · `ORDER_BOX_ITEM_STYLE` 제거는 파괴적이나 실사용 0건)
- [x] DOTOLI-322 biz-ui toast.show onDismiss 옵션 추가 (× 닫힘만 알림 · `useDismiss` 제거는 파괴적, 소비 앱 2곳 · 닫히는 동안 `inert` · 콜백이 던져도 닫음)
- [x] DOTOLI-331 biz-ui 하단 고정 UI safe-area 하단 여백 적용 (BottomActionBar `28px + safe area` · BottomSheet는 액션 바가 없을 때만 시트에 safe area · 페이드는 위 기준 px 고정 · 홈 인디케이터 iPhone에서도 바가 34 높아짐)
- [x] DOTOLI-365 biz-ui InfoField size · labelWidth 추가 (`size` md/sm · `labelWidth` px를 `style` minWidth로 · 가로형 간격 16 · 값 오른쪽 정렬 · 라벨 `shrink-0`)
- [x] DOTOLI-366 biz-ui InfoField value ReactNode 지원 (값 일부 강조용 · 색은 쓰는 쪽이 `Typography` `color`로 · 비파괴)
- [x] DOTOLI-368 biz-ui OrderNotiCollapse 라벨 · 테마 지정 (`type` 제거 → `label` · `theme` primary/yellow/red · 파괴적, 소비처 고객앱 변경 이력 1곳)
- [x] DOTOLI-371 biz-ui LabelCheckbox 추가 (체크박스 + 인라인 문구 한 줄 · `Checkbox`에 `label`을 열지 않고 별도 컴포넌트 · 비파괴)

Button 계열 후속 3종은 신규 베이스 컴포넌트 없이 바로 착수 가능합니다 — `Icon` · `ButtonIcon` · `TOUCH_TARGET_STYLE`(당시 이름 `BUTTON_TOUCH_TARGET_STYLE`)이 이미 있습니다. 권장 순서는 Filter → FloatingPill → IconButton입니다.

DOTOLI-224로 Figma Button 섹션이 전부 끝나고 DOTOLI-226부터 Input 계열입니다. InputField는 Button 계열 산출물을 그대로 물어 씁니다 — 트레일링 아이콘은 `IconButton`(`sm`=24px), `verify`의 확인 버튼은 `CtaButton`(`sm`=32px)이 크기까지 정확히 맞습니다.

`base/white`는 Filter에서 **별도 토큰을 만들지 않고 Tailwind 기본 `white`를 쓰는 것으로 확정**했습니다 (Figma `base/white`가 `#ffffff`로 동일). FloatingPill · IconButton도 이 결정을 따릅니다 — [`components/button.md`](./components/button.md) 「계열 공통 결정」.

DOTOLI-227 다음은 Figma [Order 섹션](https://www.figma.com/design/IGi6n6Cz0bB54WWlhivIOH/-Design-system--BIZpartner?node-id=203-847&m=dev) (`203:847`)의 컴포넌트 세트 5종입니다. **Badge를 먼저 넣습니다** — Order 섹션 밖(`75:4714`)에 있지만 OrderInputCard의 `inputClosed`가 실제로 물어 씁니다. 순서는 DOTOLI-228 Badge → 229 OrderBoxCell → 230 OrderBox → 231 OrderDateInfo → 232 QuantityStepper → 233 OrderInputCard이고, 이 중 **231 · 232는 선행이 없어 병렬로 가도 됩니다.**

의존 관계는 두 갈래뿐입니다.

| 컴포넌트          | 무엇을 물어 쓰는가                                          |
| ----------------- | ----------------------------------------------------------- |
| `OrderBox`        | `OrderBoxCell` (인스턴스 4개)                               |
| `QuantityStepper` | `IconButton` `lg`(40px) — 기구현                            |
| `OrderInputCard`  | `CtaButton` `sm`(32px) — 기구현 · `Badge` — **이번에 신규** |

Order 계열은 `src/components/Order/` 그룹을 새로 엽니다. Badge는 계열이 아직 없어 `src/components/Badge/`에 단독으로 둡니다.

DOTOLI-233 다음은 Figma [Info 섹션](https://www.figma.com/design/IGi6n6Cz0bB54WWlhivIOH/-Design-system--BIZpartner?node-id=177-520&m=dev) (`177:520`)의 5종입니다. 의존은 한 갈래뿐이라 **IconCircle이 NotificationCard보다 먼저**고, `Divider` · `InfoField` · `InfoItem`은 선행이 없어 병렬로 가도 됩니다.

| 컴포넌트           | 무엇을 물어 쓰는가                                                     |
| ------------------ | ---------------------------------------------------------------------- |
| `NotificationCard` | `IconCircle` `md`(48px) — DOTOLI-234 · `CtaButton` `sm`(32px) — 기구현 |

DOTOLI-238 다음은 오버레이 계열입니다. 껍데기는 DOTOLI-239가 끝냈고([`components/overlay.md`](./components/overlay.md)) **다음은 BottomSheet · ConfirmModal 실물 2종**이었고, **ConfirmModal이 DOTOLI-265 · BottomSheet가 DOTOLI-270으로 나갔습니다**(ESC · 초기 포커스는 265에서 `Overlay`로 들어갔고, 270은 `Overlay`에 아무것도 더하지 않았습니다). 둘 사이에 의존이 없어 병렬로 갔습니다. `Overlay`는 **비공개**(`components/shared/`)라 소비자의 진입점이 이 둘뿐이고, 그래서 두 티켓이 시각 검증(스토리)까지 함께 집니다. Overlay는 배경 탭에서 `onClose` 콜백만 넘기므로 **정책 COM-008(이탈 방지) · 물리 뒤로가기 · ESC 처리는 각 컴포넌트 티켓이 맡습니다.** 그 티켓에서 `overlay-kit`을 peerDependency로 넣을지도 함께 올라왔고, **실물 2종이 모두 기준에 해당하지 않아 DOTOLI-270에서 미도입으로 확정했습니다** — 판단 기준과 실측 근거는 [`components/overlay.md`](./components/overlay.md) 「후속 티켓 판단 기준」에 있습니다.

**BottomSheet · ConfirmModal은 당시 티켓이 없었고, 먼저 나간 것이 DOTOLI-241~250입니다**(ConfirmModal은 이후 DOTOLI-265로 나갔습니다). Figma `component` 페이지에서 미구현 섹션 20개 중 **오버레이에 의존하지 않는 8개 섹션을 뽑았고**, 나머지 10개(BottomSheet · ConfirmModal · Toast · CollapseButton · FaqAccordion · OrderNotiCollapse · InfoBanner · StatusAlertBanner · Notification · Calendar 계열 5종)는 다음 배치입니다. **Tag · MenuItem · Notification · InfoBanner · StatusAlertBanner · CollapseButton · FaqAccordion · OrderNotiCollapse가 여기서 먼저 빠져나가 DOTOLI-257~264로 끝났고, Toast는 DOTOLI-266~268로 끝났습니다.** 남은 8개 전부 **DOTOLI-239와 병렬로 가도 됐고**, 새로 만들 베이스 컴포넌트도 없었습니다. **BottomSheet가 DOTOLI-270으로 끝나 이 배치에서 남은 것은 Calendar 계열 5종뿐이었고, 그중 잎에 해당하는 `CalendarDayButton`이 DOTOLI-271로 나갔습니다.**

의존은 두 갈래뿐이고 나머지 6개는 선행이 없습니다.

| 컴포넌트         | 무엇을 물어 쓰는가                                                           |
| ---------------- | ---------------------------------------------------------------------------- |
| `ItemCheckbox`   | `Checkbox`의 `CheckboxBase` · `CheckboxIcon` — DOTOLI-241 · 242              |
| `ToggleListItem` | `Toggle` — DOTOLI-243                                                        |
| `SearchInput`    | `Input/shared`(`resolveInputState` · `InputMessage`) · `IconButton` — 기구현 |

**Figma 심볼명이 그대로 컴포넌트명이 아닌 곳이 한 군데 있습니다.** Chip 섹션의 레이어는 `Chip`(`useIcon=false`) · `ChipCheck`(`useIcon=true`) 둘로 나뉘어 있지만 **variant 축이 `isSelected × useIcon`으로 동일**합니다. DOTOLI-245를 하나로 잡은 이유이고, 실측에서 두 세트의 다른 축이 나오면 그때 쪼갭니다.

**폴더는 Figma 섹션이 아니라 이름 프리픽스를 따릅니다.** `Info/InfoField` · `Info/InfoItem`만 그룹으로 묶고 `Divider` · `IconCircle` · `NotificationCard`는 단독 폴더입니다. `Button/CtaButton` · `Input/InputField` · `Order/OrderBox`가 전부 「프리픽스 = 그룹명」이었고, 뒤의 3종은 Info 전용이 아니라 범용이라 섹션명을 따라가면 다른 계열에서 쓸 때 위치가 어색해집니다. 단독 폴더는 Badge 선례입니다.

### biz-ui 패키징

- [x] DOTOLI-299 biz-ui App Router(RSC) 대응 — 번들 최상단 `'use client'` (+ terser `compress.directives: false`가 짝)
- [x] DOTOLI-300 biz-ui 상수·유틸을 클라이언트 경계 밖으로 — `dist` 청크 3분할 (**299의 회귀 수정.** 배너 한 장이 상수까지 클라이언트 참조로 만들었고, 컴포넌트와 달리 **에러 없이 조용히** 깨졌습니다)

소비 앱(`biz-customer-app`의 `apps/web`)이 Next 15 **App Router**로 확정되면서 나온 유일한 biz-ui 측 과제입니다. Figma 축·실측과 무관한 패키징 층이라 컴포넌트 그룹과 섞지 않고 따로 둡니다.

### biz-ui 주문 메인 개편 선행

- [x] DOTOLI-332 biz-ui > CtaButton 어두운 배경용 테마 추가
- [x] DOTOLI-333 biz-ui > 주간 날짜 상태 칸 컴포넌트 추가
- [x] DOTOLI-334 biz-ui > Tab 컴포넌트 추가
- [x] DOTOLI-335 biz-ui > OrderBox SKU 세로 목록으로 교체
- [ ] DOTOLI-336 biz-ui > OrderDateInfo 배송 정보를 마감 표기로 교체
- [x] DOTOLI-339 biz-ui > CtaButton xl 사이즈 · 높이 조절 추가
- [x] DOTOLI-340 biz-ui > CalendarDayButton 어두운 배경 · 주문 상태 표시 추가
- [x] DOTOLI-341 biz-ui > InfoBanner 고정 띠지 테두리 제거 옵션 추가
- [x] DOTOLI-342 biz-ui > StatusAlertBanner 회색 테마 추가
- [x] DOTOLI-343 biz-ui > NotificationCard 설명 · 부제 글자 크기 확대
- [ ] DOTOLI-344 biz-ui > InfoItem 여러 줄일 때 아이콘 첫 줄 가운데 정렬
- [x] DOTOLI-345 biz-ui > Calendar 월요일 시작 옵션 추가

소비 앱의 주문 메인 개편(ORD-MAIN)에 필요한 DS 작업입니다. 티켓별 범위와 이 작업을 기다리는 소비 앱 티켓은 `biz-customer-app`의 `docs/order/main/plan.md` 「선행 DS(dotoli)」 · 「태스크 상세」의 DS 절에 있어 여기 옮기지 않습니다. 332~336은 디자인 출처가 Figma가 아니라 디자인 아티팩트(`claude.ai/artifact/BNjNgpDeuFY8x6EhkBtdUJ`)라, 색은 DS 토큰을 따르고 구조와 상태만 옮겼습니다. 339부터는 11/18 결정으로 DS Figma에 추가된 심볼이 출처입니다. 341~344도 같은 시안에서 나왔고, 345는 Figma 변경 없이 코드에 빠져 있던 옵션입니다. 344의 범위는 아래 「태스크 상세」에 있습니다.

### biz-ui 주간주문 시안 반영

- [x] DOTOLI-346 biz-ui > OrderInputCard 마감 보조줄 · 사유 배지 추가
- [x] DOTOLI-347 biz-ui > QuantityStepper 경고 안내 추가
- [x] DOTOLI-348 biz-ui > 쓰지 않는 CtaButton white 테마 · OrderWeekStatus · Tab filled 변형 제거
- [x] DOTOLI-353 biz-ui > QuantityStepper 증감 아이콘 20px 축소

소비 앱 주문 등록(ORD-REG)의 11/23 주간주문 시안(`1XFNe18voQAN71SyqCl4qV` `241-22108`)에서 나온 작업입니다. 티켓별 범위는 `biz-customer-app`의 `docs/order/registration/plan.md` DS1 · 5 절과 `docs/order/main/plan.md` DS1~DS3 절에 있습니다.

### biz-ui 주문 확인 · 완료 시안 반영

- [x] DOTOLI-349 biz-ui > Badge 라벨 글자 크기 14px 로 확대
- [x] DOTOLI-350 biz-ui > OrderDateInfo 날짜 글자 Figma 값으로 복원
- [x] DOTOLI-354 biz-ui > OrderBox · OrderInputCard 품목 목록 공통화
- [x] DOTOLI-351 biz-ui > OrderBox 테두리 상자 변형 · 빈 상자 표시 추가

소비 앱 주문 확인 · 완료 화면(BP-250)을 11/23 시안(`1XFNe18voQAN71SyqCl4qV` W8 `241:22514` · W21 `241:22567` · W9 `241:22610`)과 DS Figma에 대조하다 나온 작업입니다(11/24 발행, 에픽 DOTOLI-212 · Sprint 13).

### biz-ui DS Figma 11/25~26 개편 반영

- [x] DOTOLI-355 biz-ui > OrderBoxCell 수량 줄 복원 · OrderBox 상자형 정리
- [x] DOTOLI-356 biz-ui > OrderDateInfo 제목 · 설명 글자 묶음으로 교체
- [x] DOTOLI-357 biz-ui > OrderInputCard 주문 상태 unset · zero · ordered 와 잠금 상태로 교체
- [x] DOTOLI-358 biz-ui > Tab 라벨 글자 14px 로 축소
- [x] DOTOLI-359 biz-ui > BottomActionBar 세로 배치 추가

biz-customer-app 주문 메인 신규 시안(Claude Design 캔버스 Q1~Q5)을 Figma로 옮기면서 DS Figma(`IGi6n6Cz0bB54WWlhivIOH`)를 코드와 맞춰 고쳤고(11/25~26 publish), 그 변경을 코드에 반영합니다(11/26 발행, 에픽 DOTOLI-212 · Sprint 13). 357은 355 · 356 뒤에 갑니다. 기존 시안(①)은 대상이 아니고 신규 시안만 맞춥니다. 범위는 아래 「태스크 상세」에 있습니다.

### biz-ui 로딩 스켈레톤 시안 반영

- [x] DOTOLI-361 biz-ui > HeaderBar 제목 로딩 표시 추가

소비 앱 주문 메인 첫 로딩 시안 SK1(`1XFNe18voQAN71SyqCl4qV` `619:35`)이 헤더 업체명 자리를 스켈레톤 막대로 그리면서 나온 작업입니다(11/27 발행, 에픽 DOTOLI-212 · Sprint 13). 소비 앱 쪽은 BP-270입니다.

### biz-ui 고정주문 이번만 변경 표시

- [x] DOTOLI-364 biz-ui > OrderDateInfo 날짜 보조 라벨 추가

고정주문 「이번만 변경」 날짜 목록 시안(`1XFNe18voQAN71SyqCl4qV` E4-B `704:194`)이 이번만 수량을 바꾼 날을 날짜 옆 노란 라벨로 표시하면서, DS Figma OrderDateInfo(`203:872`)에 `hasNote` · `note`가 생겼습니다(11/30 publish). 그 변경을 코드에 반영합니다(11/30 발행, 에픽 DOTOLI-212 · Sprint 13).

### biz-ui 하단 탭 두 탭 노출

- [x] DOTOLI-370 biz-ui > BottomTab > 탭 숨김 옵션 추가

고객앱 하단 탭을 당분간 「주문 · 내정보」 두 탭으로 가기로 하면서(12/03 사용자 결정, 거래내역은 ver2 범위) 나온 작업입니다(12/03 발행, 에픽 DOTOLI-212 · Sprint 13). 시안은 `1XFNe18voQAN71SyqCl4qV` V1-4 `830:129`입니다.

### biz-ui 달력 날짜 라벨

- [x] DOTOLI-373 biz-ui > Calendar > 날짜 라벨 추가

달력에 오늘 표시가 없다는 문제에서 시작해, 오늘 · 해지일 · 공휴일 이름을 날짜 아래 라벨 하나로 묶었습니다(12/15 발행, 에픽 DOTOLI-212 · Sprint 14). DS Figma `CalendarDayButton`에 `hasLabel`과 중첩 `CalendarDayLabel`(`1483:1064`)이 생겼습니다.

### biz-ui 확인 모달 콘텐츠 영역

- [x] DOTOLI-375 biz-ui > ConfirmModal > 본문 하단 콘텐츠 영역 추가

고객앱 내정보의 탈퇴 전 위임 안내(MYD1 계열)와 마스터 위임 확인(MYE1-M2) 팝업이 본문 아래 InfoField 목록을 넣으면서 나온 작업입니다(12/16 발행, 에픽 DOTOLI-212 · Sprint 14). DS Figma `ConfirmModal`(`337:3613`)에 SLOT `content`와 BOOLEAN `hasContent`가 생겼습니다.

### biz-ui 토스트 스택

- [x] DOTOLI-376 biz-ui > Toaster > 토스트 스택 노출

비즈파트너 메인 레이아웃에서 초대 · 권한 변경 · 승인 대기 토스트가 한꺼번에 뜰 수 있는데 단일 슬롯이라 앱(BP-369)이 시간차로 우회하고 있던 것을 푼 작업입니다(12/17). DS Figma Toast 섹션에 스택 시안이 없어 방향 · 간격 · 장수는 진주님 결정으로 정했습니다.

### biz-ui 긴 문구 줄바꿈

- [x] DOTOLI-377 biz-ui > SelectionItem · InputField > 긴 문구 줄바꿈

비즈파트너 고객앱 회원탈퇴 사유 화면에서 「담당 업무가 바뀌었어요 (퇴사·부서 이동)」처럼 긴 선택지가 `선택중` 배지 때문에 말줄임으로 잘리던 것을 푼 작업입니다(12/21 발행, 에픽 DOTOLI-212 · Sprint 15). 말줄임 대신 줄바꿈하고 `\n`도 받는 기본 동작 변경으로, 진주님이 정했습니다.

### biz-ui OrderBox 이전 → 새 수량

- [x] DOTOLI-378 biz-ui > OrderBox > 이전 수량 → 새 수량 표기 추가

고객앱 BP-386(고정주문 예정 카드 · 바뀌는 수량 시트)이 요일별로 바뀐 패키지만 「6박스 (450개) ➔ 8박스 (600개)」로 보여 주려다 나온 작업입니다(12/21 발행, 에픽 DOTOLI-212 · Sprint 15). 시안은 `1XFNe18voQAN71SyqCl4qV` C4 `1502:146`, 색 · 화살표는 진주님 결정입니다.

### biz-ui OrderBox 수량 0 · 미주문 구분

- [x] DOTOLI-380 biz-ui > OrderBox > 수량 0 「0박스」 · 미주문 회색 「주문 없음」 구분

고객앱 1차 QA 주문 관리 묶음(BP-438)에서 주문 기록 api의 null(미주문)과 0(0으로 발주)이 둘 다 회색 「주문 없음」으로 그려진다고 지적된 것을 푼 작업입니다(12/23). 규칙은 진주님 12/22 결정이고, 고객앱은 DS 배포 전까지 로컬 `OrderDayBox`로 같은 모양을 그립니다.

### biz-ui SelectionItem 테두리

- [x] DOTOLI-381 biz-ui > SelectionItem > hasBorder 추가

고객앱 UT 업체 선택(`SelectionItem`)과 업체 선택 시트(`ActionSelectionItem`)가 흰 배경 위에 놓여 미선택 카드의 경계가 안 보이는 것을 푼 작업입니다(12/28 발행, 에픽 DOTOLI-212 · Sprint 15). DS 세트 `128:474`에 `hasBorder` 축이 생겨 12/28 publish됐습니다. 고객앱 적용은 이 티켓 밖입니다.

### biz-ui HeaderBar 한쪽 버튼 타이틀 가운데

- [x] DOTOLI-383 biz-ui > HeaderBar > 한쪽 버튼만 있을 때 타이틀 가운데 정렬

고객앱 1차 QA에서 뒤로만 있는 화면(조직관리 등)의 타이틀이 가운데가 아니라는 지적을 푼 작업입니다(12/29 발행, 에픽 DOTOLI-212 · Sprint 15). 고객앱 버전업은 BP 티켓으로 따로 합니다.

---

## 태스크 상세

**완료된 티켓은 상세를 걷어내고 링크만 둡니다.** 착수 전 계획과 실제 구현은 반드시 갈리는데, 그때 진실은 구현 기록 쪽입니다. 계획을 그대로 두면 볼 때마다 어느 쪽이 맞는지 대조해야 하고 파일만 단조 증가합니다. 유지 규칙은 [`apps/biz-ui/CLAUDE.md`](../../apps/biz-ui/CLAUDE.md) 「문서 유지」를 따릅니다.

아래 값은 **출처를 따로 적지 않았으면 문서 프레임에서 눈으로 읽은 것**이라 착수 시 심볼에서 다시 실측합니다 (CLAUDE.md 「작성 전 절차」 4).

### DOTOLI-344 · InfoItem 여러 줄일 때 아이콘 첫 줄 가운데 정렬

현재 루트는 `items-start`, 아이콘 박스는 `h-[23px] w-[16px]`(`body` 행높이)입니다. 여러 줄일 때 아이콘이 첫 줄 높이 안에서 세로 가운데에 오도록 맞춥니다. 글리프가 박스 안에서 실제로 어디에 놓이는지 렌더로 실측한 뒤 고칩니다.

DOTOLI-318에서 `InfoBanner`가 이 컴포넌트의 결정에 맞춰 첫 줄 정렬(`items-start` + 아이콘 `h-[20px]`)로 바뀌었습니다. InfoItem 기준이 바뀌면 InfoBanner도 같이 맞출지 이 티켓에서 판단합니다.

### 완료된 티켓

| 티켓       | 작업                                                           | 기록                                                                                    |
| ---------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| DOTOLI-213 | 패키지 생성 및 빌드 환경 구성                                  | [frontend.md](./frontend.md)                                                            |
| DOTOLI-214 | 스타일 레이어 및 디자인 토큰 (color · typography)              | [frontend.md](./frontend.md)                                                            |
| DOTOLI-215 | Storybook 연동 및 문서화                                       | [frontend.md](./frontend.md)                                                            |
| DOTOLI-217 | 토큰 프리픽스 제거 및 컴포넌트 컨벤션 문서화                   | [frontend.md](./frontend.md) · [CLAUDE.md](../../apps/biz-ui/CLAUDE.md)                 |
| DOTOLI-218 | 기반 프리미티브 (Icon · Typography · Flex)                     | [frontend.md](./frontend.md)                                                            |
| DOTOLI-219 | CtaButton (+ `ButtonIcon`)                                     | [components/button.md](./components/button.md)                                          |
| DOTOLI-222 | Filter                                                         | [components/button.md](./components/button.md)                                          |
| DOTOLI-223 | FloatingPill (+ `--shadow-20`)                                 | [components/button.md](./components/button.md)                                          |
| DOTOLI-224 | IconButton                                                     | [components/button.md](./components/button.md)                                          |
| DOTOLI-226 | InputField (+ `Input/shared` · `InputMessage`)                 | [components/input.md](./components/input.md)                                            |
| DOTOLI-227 | TextArea (+ shadow · radius 토큰 스케일)                       | [components/input.md](./components/input.md)                                            |
| DOTOLI-228 | Badge                                                          | [components/badge.md](./components/badge.md)                                            |
| DOTOLI-229 | OrderBoxCell                                                   | [components/order.md](./components/order.md)                                            |
| DOTOLI-230 | OrderBox                                                       | [components/order.md](./components/order.md)                                            |
| DOTOLI-231 | OrderDateInfo                                                  | [components/order.md](./components/order.md)                                            |
| DOTOLI-232 | QuantityStepper                                                | [components/order.md](./components/order.md)                                            |
| DOTOLI-233 | OrderInputCard (+ `Order/shared`)                              | [components/order.md](./components/order.md)                                            |
| DOTOLI-234 | IconCircle (+ `--color-black` 토큰)                            | [components/icon-circle.md](./components/icon-circle.md) · [frontend.md](./frontend.md) |
| DOTOLI-235 | Divider                                                        | [components/divider.md](./components/divider.md)                                        |
| DOTOLI-236 | InfoField (+ `Info/` 그룹)                                     | [components/info.md](./components/info.md)                                              |
| DOTOLI-237 | InfoItem                                                       | [components/info.md](./components/info.md)                                              |
| DOTOLI-238 | NotificationCard                                               | [components/notification-card.md](./components/notification-card.md)                    |
| DOTOLI-239 | Overlay (+ `Portal` · `--color-dim` · `--animate-*`)           | [components/overlay.md](./components/overlay.md) · [frontend.md](./frontend.md)         |
| DOTOLI-241 | Checkbox (+ `TOUCH_TARGET_STYLE`을 `components/shared`로 이동) | [components/checkbox.md](./components/checkbox.md)                                      |
| DOTOLI-242 | ItemCheckbox (+ `CheckboxBase` · `CheckboxIcon` 분리)          | [components/checkbox.md](./components/checkbox.md)                                      |
| DOTOLI-243 | Toggle                                                         | [components/toggle.md](./components/toggle.md)                                          |
| DOTOLI-244 | ToggleListItem (+ `ToggleBase` · `ToggleTrack` 분리)           | [components/toggle.md](./components/toggle.md)                                          |
| DOTOLI-245 | Chip                                                           | [components/chip.md](./components/chip.md)                                              |
| DOTOLI-246 | SelectionItem                                                  | [components/selection-item.md](./components/selection-item.md)                          |
| DOTOLI-247 | SearchInput (+ `resolveSearchInputState`)                       | [components/input.md](./components/input.md)                                            |
| DOTOLI-248 | NavigationListItem                                             | [components/navigation-list-item.md](./components/navigation-list-item.md)              |
| DOTOLI-249 | BottomTab (+ `BottomTabItem` · `safe-area-bottom` 첫 사용)     | [components/bottom-tab.md](./components/bottom-tab.md)                                  |
| DOTOLI-250 | HeaderBar (+ 비공개 조각 4종)                                  | [components/header-bar.md](./components/header-bar.md)                                  |
| DOTOLI-257 | Tag                                                            | [components/tag.md](./components/tag.md)                                                |
| DOTOLI-258 | MenuItem (`IconCircle` 재사용)                                 | [components/menu-item.md](./components/menu-item.md)                                    |
| DOTOLI-259 | Notification (+ `CtaButton` `text`/`sm` gap 2px 수정)          | [components/notification.md](./components/notification.md)                              |
| DOTOLI-260 | InfoBanner (`theme` 5종 · `isSticky`)                          | [components/info.md](./components/info.md)                                              |
| DOTOLI-261 | StatusAlertBanner (`theme` 4종 · 꼬리 clip-path)               | [components/status-alert-banner.md](./components/status-alert-banner.md)                |
| DOTOLI-262 | CollapseButton (라벨 DS 소유 · caret 회전)                     | [components/button.md](./components/button.md)                                          |
| DOTOLI-263 | FaqAccordion (+ `FaqAccordionList` · 열림 집합 소유)           | [components/faq-accordion.md](./components/faq-accordion.md)                            |
| DOTOLI-264 | OrderNotiCollapse (헤더 전용 · `type` 4종)                     | [components/order.md](./components/order.md)                                            |
| DOTOLI-265 | ConfirmModal (`Overlay` 첫 실물 · ESC · 초기 포커스)           | [components/confirm-modal.md](./components/confirm-modal.md) · [overlay.md](./components/overlay.md) |
| DOTOLI-266 | Toast (`status` 2종 · `IconCircle` `iconClassName` 개방)       | [components/toast.md](./components/toast.md) · [icon-circle.md](./components/icon-circle.md) |
| DOTOLI-267 | FeedbackToast (`type` 4종 · 단독 폴더)                          | [components/toast.md](./components/toast.md)                                            |
| DOTOLI-268 | toast 유틸 (`Toaster` · 단일 슬롯 큐 · 서드파티 없음)          | [components/toast.md](./components/toast.md) · [frontend.md](./frontend.md)             |
| DOTOLI-269 | BottomActionBar (`variant` 2종 · `actions` 축을 prop 유무로 흡수) | [components/bottom-action-bar.md](./components/bottom-action-bar.md)                  |
| DOTOLI-270 | BottomSheet (`Overlay` 두 번째 실물 · `overlay-kit` 미도입 확정)  | [components/bottom-sheet.md](./components/bottom-sheet.md) · [overlay.md](./components/overlay.md) |
| DOTOLI-271 | CalendarDayButton (`Calendar/` 그룹 · `selectedType` 5종)       | [components/calendar.md](./components/calendar.md)                                      |
| DOTOLI-272 | StickyCalendar (연도 이동 · 요일 헤더 · `sticky top-0 z-10`)    | [components/calendar.md](./components/calendar.md)                                      |
| DOTOLI-273 | Calendar (월 격자 · `Calendar/shared/` · `dayjs` 도입)          | [components/calendar.md](./components/calendar.md) · [frontend.md](./frontend.md)        |
| DOTOLI-274 | CalendarBottomSheet (조립 전용 · 축 없음)                       | [components/calendar.md](./components/calendar.md) · [bottom-sheet.md](./components/bottom-sheet.md) |
| DOTOLI-275 | DateBottomSheet (`type` 2종 · 제어 전용 · `basis-0 grow` 4열) + `CalendarDayButton` `aria-label` 후속 | [components/calendar.md](./components/calendar.md)                                      |
| DOTOLI-256 | CtaButton 아이콘 색 분리 (+ gap을 `variant × size`로)          | [components/button.md](./components/button.md)                                          |
| DOTOLI-277 | BottomActionBar text CTA 개방 (폭 배분 파생 · **`action`·`subAction`·`actionBarOption` 개명**) + 스토리 `argTypes` 필수 표시 보완(BottomActionBar · Calendar · CalendarBottomSheet) | [components/bottom-action-bar.md](./components/bottom-action-bar.md) · [bottom-sheet.md](./components/bottom-sheet.md) |
| DOTOLI-284 | QuantityStepper `value`를 `number \| null`로 — **미주문(`null`)과 의도적 `0` 주문을 구분**. `null`은 `empty`(회색 pill · 플레이스홀더) · `0`은 `filled`(파란 pill · 숫자 `0`)이고 감소 버튼은 둘 다 비활성. `0`의 시각은 Figma에 심볼이 없어 정한 것이라 「디자인 확인 필요」에 올림. 타입이 넓어진 것이라 비파괴이나 **`0`의 시각이 바뀜** | [components/order.md](./components/order.md) |
| DOTOLI-286 | DateBottomSheet `Linked` 재진입 깜빡임 제거 (시트 하나 유지 · 뷰 교체 · 스토리 전용) | [components/calendar.md](./components/calendar.md) · [overlay.md](./components/overlay.md) |
| DOTOLI-287 | BottomActionBar `isPending` 개방 (`Pick` 한 항목 · `disabled`는 계속 막음) + `Variants`·`Sticky` 스토리 합침 | [components/bottom-action-bar.md](./components/bottom-action-bar.md)                    |
| DOTOLI-285 | Toast `message` 줄바꿈 · `theme` 6종 개방 · `theme` 연동 `highlight` (`toast.show`까지 통과) | [components/toast.md](./components/toast.md)                                            |
| DOTOLI-288 | OrderBox 빈 상태 문구 개방 — `emptyLabel`. 기본값 `주문 없음`은 DS 소유. **`inverse` tone은 스타일 미수령으로 빠져 317로 넘어감** | [components/order.md](./components/order.md) |
| DOTOLI-289 | PageBody (`variant` 7종 · 페이지 세로 구획 · `stickyTop` 부착) + CLAUDE.md 테두리 규칙 표로 정리 | [components/page-body.md](./components/page-body.md) · [CLAUDE.md](../../apps/biz-ui/CLAUDE.md) |
| DOTOLI-296 | InfoBanner `title` 추가 + **`label` → `description` 개명**(`label`은 계열에서 주 텍스트) | [components/info.md](./components/info.md)                                              |
| DOTOLI-297 | Toast `message` · NotificationCard `title`을 `ReactNode`로 + **`highlight` 제거**(문장 중간 강조 · `[&_strong]:`로 색은 DS 소유 · biz-ui 첫 임의 변형 셀렉터) | [components/toast.md](./components/toast.md) · [notification-card.md](./components/notification-card.md) |
| DOTOLI-295 | ActionChip(버튼 역할 칩 · `pressed`는 `:active`) + **`Chip` 단독 폴더 → 계열 승격**(`Chip/Chip` · `Chip/ActionChip` · `Chip/shared`) | [components/chip.md](./components/chip.md)                                              |
| DOTOLI-299 | App Router(RSC) 대응 — `'use client'` + terser `compress.directives: false`. **상수까지 클라이언트 참조가 되는 회귀를 냄** | [frontend.md](./frontend.md) · [CLAUDE.md](../../apps/biz-ui/CLAUDE.md) |
| DOTOLI-300 | `dist` 청크 3분할(`index` · `shared` · `client`) — 299 회귀 수정. 경계는 `manualChunks`가 경로 규약으로 결정, 소스 무수정 | [frontend.md](./frontend.md) · [CLAUDE.md](../../apps/biz-ui/CLAUDE.md) |
| DOTOLI-303 | `LinkCtaButton` · `LinkIconButton` 추가 — **`next` 필수 peerDependency 도입**(DS 첫 프레임워크 의존) | [components/button.md](./components/button.md) · [frontend.md](./frontend.md) |
| DOTOLI-304 | BottomTab 링크 전환 — `<button>`+`onChange` → `next/link`+`hrefs`. **파괴적 변경** | [components/bottom-tab.md](./components/bottom-tab.md)                        |
| DOTOLI-306 | `LinkNavigationListItem` 추가 + **NavigationListItem 계열 승격**(`shared`가 시각 소유). 비파괴 | [components/navigation-list-item.md](./components/navigation-list-item.md)     |
| DOTOLI-307 | HeaderBar `titleAs` 개방(기본값 `span` · `ConfirmModal` 선례) + **진행 바가 헤더를 3px 늘리던 것 수정**(`absolute bottom-0`). 비파괴 | [components/header-bar.md](./components/header-bar.md)                        |
| DOTOLI-310 | HeaderBar 접근성 보완 — 타이틀 버튼 `aria-haspopup` · `aria-expanded`(`isTitleExpanded`) + **알림 버튼 이름을 미읽음 여부로 분기** · `NotificationCard` 장식 점 `aria-hidden`. 비파괴 | [components/header-bar.md](./components/header-bar.md) · [CLAUDE.md](../../apps/biz-ui/CLAUDE.md) |
| DOTOLI-311 | `ActionSelectionItem` 추가 + **SelectionItem 계열 승격**(`shared`가 시각 소유). 즉시 실행 목록은 버튼판이 맡고 radio판에는 `onClick`을 열지 않음. 비파괴 | [components/selection-item.md](./components/selection-item.md)                |
| DOTOLI-312 | HeaderBar 알림 벨 링크 전환 — `<button>`+`onNotificationClick` → `next/link`+`notificationHref`. `BottomTab`(304)과 같은 통짜 전환 기준. **파괴적 변경**(`onNotificationClick` · `HEADER_BAR_NOTIFICATION_BUTTON_STYLE` · `HeaderBarNotificationButtonProps` 제거) | [components/header-bar.md](./components/header-bar.md)                        |
| DOTOLI-314 | BottomTab · BottomActionBar root `ref` 개방 — 소비 앱이 `--toast-offset`을 실측하려면 필요. **레이아웃 컴포넌트에 네이티브 통로를 연 첫 사례**(`ref`가 실제로 배선된 기존 19개는 전부 인터랙티브 컨트롤). 비파괴 | [components/bottom-tab.md](./components/bottom-tab.md) · [bottom-action-bar.md](./components/bottom-action-bar.md) |
| DOTOLI-315 | NotificationCard 이력 행을 보조 정보 행으로 일반화 — `history: { registeredAt, registrant }` → `meta: { text, extraText? }`. 소비앱 오류 화면이 이 줄에 고객센터 번호 한 줄만 넣어 구분선이 빠짐. **파괴적 변경**(`history` · `NotificationCardHistory` · `NOTIFICATION_CARD_HISTORY_STYLE` · `NOTIFICATION_CARD_HISTORY_DIVIDER_STYLE` · `HISTORY_TIME` · `HISTORY_REGISTRANT` 제거)이나 소비 앱 실사용 0건 | [components/notification-card.md](./components/notification-card.md) |
| DOTOLI-316 | HeaderBar · StickyCalendar 캐럿 웨이트를 `bold` → `fill`로 정정 + 타이틀 버튼 히트 영역 확장(`TOUCH_TARGET_NARROW_STYLE` — `body-bold` 16px가 23.2px라 WCAG 2.5.8 미달). **bbox로는 `fill`과 `regular`를 가를 수 없고**(13px에서 0.00025px 차이) path 모양으로 판정해야 함. `bold`를 끝점 좌표로 읽으면 렌더 bbox와 어긋나는 것이 최초 오판의 원인. 시각은 0.4px 차이 | [components/header-bar.md](./components/header-bar.md) · [calendar.md](./components/calendar.md) |
| DOTOLI-317 | OrderBox `inverse` variant 추가 — `tone` 축을 따로 열면 디자인 없는 조합 7개를 구현이 지어내야 해서 `variant`의 네 번째 값으로. **「빈 상태는 variant를 타지 않는다」 결정을 뒤집음**(배경만 `EMPTY_BACKGROUND`로 분기, 기존 세 variant는 값 동일). 상단 라인·backdrop blur는 Figma도 부모 프레임에 두고 있어 소비 앱 몫. 컴포넌트 API는 비파괴이나 **내부 상수 두 개의 모양이 바뀜**(`ORDER_BOX_EMPTY_STYLE`에서 `bg-gray-100` 제거 · `OrderBoxVariantStyles`에 필수 필드 추가) — 실사용 0건 | [components/order.md](./components/order.md) |
| DOTOLI-318 | InfoBanner 루트 `items-center` → `items-start` + 아이콘 `h-[20px]`(`label` 행높이). 여러 줄일 때 아이콘을 첫 줄에 붙임. **Figma `2863:17016`의 가운데 정렬과 다름** — `InfoItem`이 먼저 내린 「접히는 문구가 기본값」 결정에 계열을 맞춤. 캐럿은 `self-center`로 가운데 유지. **DOTOLI-296의 「`items-center` 유지」 결정을 뒤집음** | [components/info.md](./components/info.md) |
| DOTOLI-319 | OrderBoxCell 폭 수정. `flex-1` + `max-w-[110px]`이 같이 걸려 셀이 110에서 멈추고 우측이 비던 것(3개는 컨테이너 386 초과, 1 · 2개는 거의 항상)을 OrderBox `grid-cols-3`으로 바꿔 **셀을 항상 1/3로 고정**. `OrderBoxCell`의 `min-w-[92px]` · `max-w-[110px]` 제거(**Figma 컴포넌트 값을 버리는 디자인 변경**, 디자인 확인 필요). **「`min-w`·`max-w`를 컴포넌트가 들고 간다」(DOTOLI-229) · 「Cell에는 `flex-1`만」(DOTOLI-230) 결정을 뒤집음**. 338 · 3개에서 셀 94로 Figma와 같음. `ORDER_BOX_ITEM_STYLE` 제거는 **파괴적 변경**이나 소비 앱 import 0건 | [components/order.md](./components/order.md) |
| DOTOLI-322 | `toast.show`에 `onDismiss` 추가. **× 로 닫을 때만** 부르고 자동 소멸 · `toast.dismiss()` · 액션 · 교체에서는 부르지 않음(소비 앱 BP-95 「닫기 시 하루 재노출 안 함」). **`useDismiss`를 걷어내고 `onDismiss` 유무로 × 표시를 정함. DOTOLI-268의 「`useDismiss`가 유틸 층에서 되살아납니다」를 뒤집은 파괴적 변경**이고 소비 앱 `useOrderNoticeToastEffect` 2곳 수정 필요. 소멸 200ms 동안 ×·액션 재클릭으로 콜백이 두 번 불리던 것도 `inert`로 막음. 래퍼에 걸면 두 번째 탭이 페이지로 새서 안쪽 `contents` 요소에 검. 소비자 콜백(`onDismiss` · 액션 `onClick`)이 예외를 던져도 `finally`로 닫고 에러는 다시 던짐. `resolveToastAction`의 닫기 인자 `onDismiss` → `onClose` 개명 | [components/toast.md](./components/toast.md) |
| DOTOLI-331 | 하단 고정 UI safe-area 하단 여백 — `BottomActionBar` `pb-[28px]` → `28px + safe area`(`calc`. `max`는 제스처 내비게이션에서 값이 그대로라 무효) · `BottomSheet`는 `actionBarOption`이 없을 때만 시트에 `safe-area-bottom`. Android 테스트앱에서 바닥 요소가 내비게이션 바에 붙던 것. **DOTOLI-269 「`pb-[28px]` 유지」 · DOTOLI-270 「시트에 safe area 안 검」 결정을 뒤집음**. 홈 인디케이터가 있는 iPhone에서도 바가 34 높아지는 시각 변경(디자인 확인 필요)이고, 그에 맞춰 페이드 구간을 `%`에서 위 기준 12.71px 고정으로 바꿈. `--toast-offset`은 실측값에서 inset을 빼는 기존 식이 바 높이와 상관없이 맞아 소비 앱 변경 없음 | [components/bottom-action-bar.md](./components/bottom-action-bar.md) · [bottom-sheet.md](./components/bottom-sheet.md) · [bottom-tab.md](./components/bottom-tab.md) · [toast.md](./components/toast.md) |
| DOTOLI-332 | CtaButton `white` 테마 추가(어두운 배경 위). 디자인은 `filled` · `text`만 있고 `outlined` · `tonal`은 primary 값을 그대로 물려받음. 출처는 Figma가 아니라 디자인 아티팩트라 hover · pressed · disabled는 DS가 정함(디자인 확인 필요). 함께 **`useUnderline` 개방**: 밑줄 링크가 white(「주문 중지 등록」)와 primary(「주문 관리 › 고정주문」) 양쪽에 있어 테마에 묶지 않음. 밑줄을 버튼에 걸면 아이콘 글리프까지 번져서 `CtaButton` · `LinkCtaButton`의 라벨을 `<span>`으로 감쌈. 비파괴이고 기존 테마 시각은 그대로 | [components/button.md](./components/button.md) |
| DOTOLI-333 | 주간 날짜 상태 칸 `OrderWeekStatus` 추가(주문 메인 상태 카드의 7칸, 표시 전용 · 어두운 카드 위 전용). 상태 5종(`ordered` · `unordered` · `deadlinePassed` · `suspended` · `noOrder`, bbodek-internal · 소비 앱 용어에 맞춤) × `size` 2종(`sm`은 날짜 숫자를 그리지 않음). 날짜는 `date: number`로 받아 계열의 `dateLabel`(「일」 포함 문자열)과 구분. 점선 원 · 사선은 **biz-ui 첫 인라인 SVG**(둥근 `border-dashed`가 WebView 엔진마다 달라 둘레를 계산해 12개로 균등 분할). 흰 반투명 글자는 `opacity-*`로 내고 CLAUDE.md 「`text-*` `/` 금지」에 한 문장 추가. 출처는 디자인 아티팩트. 함께 DOTOLI-332 스토리에 넣었던 설명 주석 3곳 제거 | [components/order.md](./components/order.md) · [CLAUDE.md](../../apps/biz-ui/CLAUDE.md) |
| DOTOLI-334 | `Tab`(탭 바) · `TabPanel` 추가, 탭 하나(`TabItem`)는 비공개. `items`를 DS가 그리는 제어 전용 컴포넌트이고 `variant` 2종(`line` 밑줄 · `filled` 회색 트랙 세그먼트, internal-ui `Tab`과 같은 이름). `line`은 주문 관리 상단 탭(BP-130), `filled`는 주문 등록 3-1 주 선택(일정 미정)이 소비처. 패널은 컨텍스트 없이 `tabId` · `value`로 `{id}-tab-{value}` · `{id}-panel-{value}` 규칙에 연결. 선택된 탭 재클릭엔 `onChange`를 부르지 않음. 키보드는 기본 탭 순서(방향키 없음). 출처는 디자인 아티팩트(Q1 · Q2 · E3 · E4) | [components/tab.md](./components/tab.md) |
| DOTOLI-335 | OrderBox를 SKU 세로 목록(왼쪽 품목명 · 오른쪽 수량, `<dl>`)으로 **교체**. variant 추가가 아니라 아티팩트 Q1의 상태만 남겨 `variant` 축(`noBg` · `default` · `past` · `inverse`)이 통째로 없어지고 DOTOLI-317 `inverse`도 정리됨. `OrderBoxCell`은 지우고 비공개 `OrderBoxRow`로, `boxes`는 `quantity`로 개명. 하루 전체 0은 `emptyLabel` 한 줄, 일부 SKU만 0은 소비 앱이 「주문 없음」 문자열을 넘김. **파괴적 변경**이라 332~334를 먼저 따로 배포했고, 소비 앱은 `OrderDayCard` · `FixedOrderDayItem` · `getOrderBoxItems`를 고쳐야 버전을 올릴 수 있음. 다른 문서의 낡은 OrderBox 인용도 정리 | [components/order.md](./components/order.md) |
| DOTOLI-339 | CtaButton `xl` 사이즈 추가(Figma `11:4337` xl 심볼 96개). 높이를 고정하지 않아 혼자 두면 79.2이고, 부모 grid 칸이나 `className`(`flex-1` · `h-full`)으로 늘어남. 높이 prop은 만들지 않음. 보조 문구 `description`은 xl에서만 받도록 **`size`와 짝지은 유니온**(컴포넌트 props로는 두 DS 첫 판별 유니온, `CtaButtonProps` · `LinkCtaButtonProps`가 `type`이 됨). xl `text`는 Figma대로 패딩이 있고, 아이콘은 34로 라벨(28)과 따로 지정. 라벨 묶음은 비공개 `CtaButtonLabel`로 `LinkCtaButton`과 공유. 색은 기존 맵 그대로라 비파괴 | [components/button.md](./components/button.md) |
| DOTOLI-340 | 어두운 배경 위 표시 전용 날짜 칸 `CalendarDayStatus` 추가(Figma `106:419`의 `theme=dark` 심볼 8개). Figma는 `CalendarDayButton`의 축으로 그렸지만 정책상 누를 수 없는 표시라 **`<button>`이 아닌 별도 컴포넌트**(`disabled`로 흉내 내는 안은 「사용할 수 없는 버튼」으로 읽혀 버림). `status` 4종(`done` · `urgent` · `empty` · `unavailable`), 폭은 부모 grid가 정하고 높이 48. `urgent` 배경 흰색 16%는 픽셀로 잼. 점선은 폭이 유동이라 CSS `border-dashed`. 스크린 리더 문장의 상태 문구는 `statusLabel`로 소비 앱이 넘김(`unavailable` 한 모양이 정책 상태 셋이라 DS가 못 정함). `OrderWeekStatus`는 쓰지 않게 됐지만 남겨 둠. 비파괴 | [components/calendar.md](./components/calendar.md) |
| DOTOLI-341 | InfoBanner `hasBorder` 추가(Figma `346:1300`의 새 축 그대로, 기본 `true`라 비파괴). Figma는 `hasBorder=false`가 고정 띠지에만 있지만 **인라인도 막지 않음**: `title`을 고정 띠지에서 막지 않은 DOTOLI-296과 같은 판단이고, 인라인 테두리 없음은 디자인 확인 필요에 올림. 색만 끄면 `inset-ring`이 `currentColor` 테두리로 남아서 ring 두께를 radius 상수에서 빼 테마 맵 `RING`에 합침(`STICKY_RING`과 같은 모양, 두 상수 값 변경은 실사용 0건). 하단 선이 box-shadow라 높이 변화 없음 | [components/info.md](./components/info.md) |
| DOTOLI-342 | StatusAlertBanner `gray` 테마 추가(아이콘 `pause` · `fill` · `gray/300`, 나머지는 4테마와 같음). weight는 렌더가 아니라 Figma 에셋 path의 서브패스 수(속 채움 2개 = `pause-fill`)로 판정. 같은 시안의 「액션만 있음」 심볼 5개는 DOTOLI-261 때부터 막지 않았던 조합이고 폭 259가 지금 렌더와 같아 **코드 변경 없이** 문서(축 2×2 · 디자인 확인 필요 해소)와 `Combinations` 스토리만 정리. 아이콘 색 스케일은 `primary` · `gray` 300, 나머지 200으로 InfoBanner 배경 · 테두리와 같은 쌍. 비파괴 | [components/status-alert-banner.md](./components/status-alert-banner.md) |
| DOTOLI-343 | NotificationCard 글자 크기 확대. 심볼 `607:3148` 실측대로 `subText` `body` → `body-lg`, `meta` 두 조각 · `period` `label` → `body`. 티켓명에 없는 기간도 심볼에서 같이 커져 포함. 토큰 신규 없음, 색 · gap · 구분선 12는 그대로. API는 그대로지만 **시각 변경**이라 소비 앱 6곳(오류 카드 2 · 주문 메인 공지 1 · 주문 메인 주차 목록 카드 3)에서 카드가 커짐. 텍스트 상자당 약 2.9px(보조 텍스트는 줄마다)이라 전부 한 줄이면 최대 약 9px, 새로 접히는 줄이 생기면 더 커짐. 기간 `blue/400` 대비 미달(3.31:1)도 디자인 확인 필요에 추가. 렌더 16조합 높이가 Figma와 행높이 반올림 차이(≤0.49)로 일치 | [components/notification-card.md](./components/notification-card.md) |
| DOTOLI-346 | OrderInputCard에 `statusLabel`(날짜 아래 줄) · `badgeLabel` · `badgeTheme`(`red` · `gray`) 추가, 품목에 `quantityLabel` 추가. 출처는 11/23 주간주문 시안 `241-22108`. 마감 문구 · 사유 문구 · 「4박스 (80개)」는 소비 앱이 조립하고 DS는 자리 · 색만 가짐. 사유 카드는 `orderStatus`를 늘리지 않고 `inputClosed` + 회색 배지. **동작 변경 둘**: `inputClosed` 기본 보조줄 「주문마감」 제거(사유 카드에서 끌 방법이 없어서), 기본 문구 띄어쓰기(「주문 입력」 · 「주문 수정」 · 「입력 필요」 · 「주문 없음」). 소비 앱 사용처 0건 | [components/order.md](./components/order.md) |
| DOTOLI-347 | QuantityStepper `warning` 상태 · `warningMessage` 추가(심볼 `1244:2615`). 저장을 막지 않는 안내라 `aria-invalid` 없이 `aria-describedby`만, error와 겹치면 error 우선. **범위가 넓어짐**: 세트 `199:823`이 가로형(상품명 왼쪽 18 · 증감 묶음 오른쪽 · 값 칸 72 · 테두리 버튼 · 배경 없는 총계)으로 다시 그려져 있어 함께 맞춤. `imageUrl` 제거(Figma `showImage` 축은 쓰지 않음), `placeholder` 기본값 `0`. 아이콘 20 ↔ `IconButton` 24는 DOTOLI-353에서 해소. 소비 앱 사용처 0건 | [components/order.md](./components/order.md) |
| DOTOLI-348 | 11/18 · 11/23 시안 변경으로 쓸 곳이 없어진 공개 API 제거: CtaButton `white` 테마(332), `OrderWeekStatus`(333, 자리는 `CalendarDayStatus`가 대체), `Tab` `filled`(334, 주 선택이 주차 버튼 + 달력 시트로 바뀜). **티켓명에 없는 `useUnderline`(332)도 같이 지움**: 앱 사용처 0건이고 밑줄 링크 둘(white · primary)이 시안에서 빠짐. 라벨 `<span>` 래핑도 걷음. `Tab` `variant` 축은 `line` 하나로 남김. 앱 origin/dev · 로컬 워크트리 사용처 0건(11/24). 레포 관례대로 patch | [components/button.md](./components/button.md) · [order.md](./components/order.md) · [tab.md](./components/tab.md) · [calendar.md](./components/calendar.md) · [CLAUDE.md](../../apps/biz-ui/CLAUDE.md) |
| DOTOLI-349 | DS Figma Badge 세트(`75:4728`) 라벨이 14 · 600 · lh 1.45로 바뀌어 `caption` → `label-semibold`. 10심볼 모두 64 × 26이라 크기 축 없이 전체 적용. 높이 24 → 26. 소비 앱 사용처는 `OrderStatusCard` 헤더 한 곳(origin/dev `02d1891`), 코드 변경 불필요 | [components/badge.md](./components/badge.md) · [order.md](./components/order.md) |
| DOTOLI-350 | OrderDateInfo 날짜 글자를 Figma로 되돌림. DS `203:872` · 11/23 시안 파일의 기존 시안 · 신규 시안 세 곳이 같은 값(평일 `body-lg-semibold` `gray-700`, 휴일 `red-600` + 「· 휴일」)이라 336의 아티팩트 값(`heading-5` `gray-900`, 휴일 `red-400`, 꼬리말 없음)을 걷음. 휴일 대비 3.41:1 → 6.15:1. 꼬리말은 `OrderInputCard`와 같은 `ORDER_HOLIDAY_SUFFIX`를 DS가 붙임. 평일 글자까지 되돌린 것은 11/25 사용자 결정. API는 그대로인 **시각 변경**이라 소비 앱이 `dateLabel`에 「휴일」을 직접 붙였다면 빼야 함 | [components/order.md](./components/order.md) |
| DOTOLI-354 | OrderBox 글자 목록을 비공개 `OrderBoxList`로 뽑고 `OrderInputCard` 주문내역 패널이 `OrderInputCardItems` 대신 함께 씀. 상자형(DOTOLI-351)을 만들다 두 목록의 줄 구조가 같아진 것을 보고 따로 발행한 선행 작업. 글자 묶음은 `OrderBoxListStyles` 상수 레코드로 쓰는 쪽이 넘기고, 0인 줄은 `OrderBoxItem.isNoOrder`(선택값)로 칠함. 목록형은 0인 줄 색이 없어 그대로. 한 줄 품목은 시각 변경 없음. `OrderInputCard` 마크업이 `dl`로 바뀌고 줄 정렬이 `items-start`가 돼 품목명이 두 줄일 때만 수량이 위로 붙음. 공개 상수 · 타입 이름 변경은 소비 앱 사용처 0건(11/25) | [components/order.md](./components/order.md) |
| DOTOLI-351 | OrderBox에 `variant` 추가(`list` 기본 · `box`). `box`는 DS Figma `169:688`의 `default` · `empty` 실측: 흰 바탕 `gray-100` 테두리 r16 padding 17/15, 글자 16 · 500 / 16 · 700 `gray-800`, 0인 줄(`isNoOrder`) `gray-400`, 빈 상자는 `gray-100` 바탕 `gray-300` 테두리 가운데 정렬 label `gray-400`. 354의 `OrderBoxList`에 감싸는 클래스와 글자 묶음만 바꿔 넘김. 목록형은 그대로. DS `noBg`(16px)와 목록형(14px) 차이는 디자인 확인 필요로 남김. 빈 상자 글자 굵기는 DOTOLI-352 몫 | [components/order.md](./components/order.md) |
| DOTOLI-353 | `IconButton` `lg` 아이콘 24 → 20px. 스테퍼에만 덮어쓰려다 DS `lg` 마스터(`81:202`) 자체가 20px인 것을 확인해 상수 한 줄을 바꿈. `LinkIconButton` 기본도 함께 20px(SearchInput · Toast · InputField는 `sm`이라 그대로). API는 그대로인 **시각 변경**이고, 소비 앱(origin/dev)은 `IconButton` · `LinkIconButton` 직접 사용 0건이라 보이는 변화 없음(11/25) | [components/button.md](./components/button.md) · [order.md](./components/order.md) |
| DOTOLI-355 | DS Figma 개편(11/25~26) 반영. OrderBox `variant`(`list` · `box`)를 지우고 상자형만 남김(11/26 사용자 결정). 한 줄을 비공개 `OrderBoxCell`로 되돌리고(`OrderBoxRow` 개명), `OrderBoxItem`을 `{ packageName, boxCount, unitCount }` 숫자로 바꿔 「4박스 (80개)」 · 0이면 「주문 없음」 `gray-400`을 DS가 조립. 잠긴 패널용 `muted`(`gray-500`)는 비공개 `isMuted`. `OrderBoxListStyles` 글자 묶음 레코드 제거. **파괴적 변경**: 소비 앱 `getOrderBoxItems` · `OrderConfirm/types.ts`가 깨지고 `OrderDayCard` · `OrderConfirmRow` · `FixedOrderDayItem`의 글자 목록이 상자로 바뀜 | [components/order.md](./components/order.md) |
| DOTOLI-356 | DS Figma `203:872` 개편 반영. 한 줄 날짜 행(마감 문구 · `action` 버튼 · 「주문마감」 배지)을 제목 + 설명 글자 묶음으로 교체. `theme`(default · muted · red) × `size`(md 기본 · lg) × `dayType`(weekday · weekend 「· 휴일」 · publicHoliday 「· 공휴일」), `hasTitle` · `hasDescription`은 `title` · `description` 유무로 파생. 버튼 · 배지는 쓰는 쪽이 조합. **파괴적 변경**: 소비 앱 `OrderDayCard` · `OrderConfirmRow`가 `dateLabel` · `isHoliday`를 `title` · `theme` · `dayType` · `size="lg"`로 옮겨야 함 | [components/order.md](./components/order.md) |
| DOTOLI-357 | DS Figma `309:1965` 개편 반영. `orderStatus`를 `unset` · `zero` · `ordered`로 바꾸고 `inputClosed`를 `isLocked`로 분리(잠긴 주문도 그림). 잠기면 버튼 없음 · 흐린 카드, 마감 배지 · `statusLabel` · `badgeLabel` · `badgeTheme`을 `description` 하나로. 왼쪽 글자는 OrderDateInfo `md`, 수량 패널은 OrderBoxList (잠기면 `gray-100` + 줄 `muted`). 휴일은 Figma `isHoliday` 대신 OrderDateInfo와 같은 `dayType`으로 받아 「· 공휴일」도 그림(11/26 사용자 결정). 휴일 요일 원은 흰 카드(`unset` · `ordered`)일 때만 빨강, 날짜 기본색 `gray-700`. `ORDER_DEADLINE_PASSED_LABEL` 제거. 파괴적 변경이나 소비 앱 사용처 0건(stage, 11/26) | [components/order.md](./components/order.md) |
| DOTOLI-358 | DS Figma `Tab`(`1371:68`) · `TabItem`(`1371:55`) 신설에 맞춰 라벨을 `body-semibold` / `body-bold`(16)에서 `label-semibold` / `label-bold`(14)로. 높이 48 · 밑줄 그대로. API 그대로인 시각 변경, 소비 앱 사용처 0건 | [components/tab.md](./components/tab.md) |
| DOTOLI-359 | DS Figma `actions=stacked`(`1379:827` · `1379:838`) 반영. `isStacked`(boolean)로 버튼을 세로로 쌓음 (위 `subAction` · 아래 `action`, 둘 다 `w-full`, 간격 8). 세로일 때 `subAction` 기본은 gray outlined(`STACKED_SUB_ACTION`), 아이콘은 `iconOption`으로. 방향 클래스를 `BOTTOM_ACTION_BAR_LAYOUT_STYLES`로 빼서 `BOTTOM_ACTION_BAR_BASE_STYLE` 값이 바뀜(외부 사용처 0건). optional이라 비파괴 | [components/bottom-action-bar.md](./components/bottom-action-bar.md) |
| DOTOLI-345 | `Calendar` · `StickyCalendar` · `CalendarBottomSheet`에 `weekStartDay`(`sunday` 기본 · `monday`) 추가. 격자는 앞 빈 칸 수만 바뀌고 주말 판정은 그대로 `day()` 기준, 머리글은 `STICKY_CALENDAR_WEEKDAYS`를 돌려 색이 요일을 따라감. 시트는 최상위 prop 하나를 양쪽에 내리고 `calendarOption`에서는 `Omit`. `DateBottomSheet`는 머리글 · 격자가 없어 제외. DS Figma에 시작 요일 축 없음(코드 전용 옵션). 빈 날짜 칸 `aria-hidden`도 함께 맞춤. 기본값이 기존 동작이라 소비 앱 영향 없음 | [components/calendar.md](./components/calendar.md) · [CLAUDE.md](../../apps/biz-ui/CLAUDE.md) |
| DOTOLI-364 | DS Figma OrderDateInfo `203:872`의 보조 라벨 반영. 제목 줄 끝(휴일 꼬리말 뒤)에 `note`를 `label` 14로 그림. 색은 `theme` 파생(`default` · `red` `yellow-700`, `muted` `yellow-600`). Figma `hasNote`는 열지 않고 `note` 유무로 파생, 기본 문구는 `ORDER_ONE_TIME_CHANGE_NOTE`로 내보냄(11/30 사용자 결정). 제목 줄 정렬 `items-center` → `items-baseline`. `OrderInputCard`도 `note`를 받아 넘김. DOTOLI-362의 `description` `ReactNode` 허용과 `WithHighlightedDescription` 스토리를 되돌림(노드 사용처 0건). optional 추가라 비파괴 | [components/order.md](./components/order.md) |
| DOTOLI-361 | DS Figma `HeaderBar` 세트에 `isTitleLoading` 축과 `type=home` 로딩 심볼 2개(`1415:814` light · `1415:825` dark)를 추가하고 코드에 `isTitleLoading`을 넣음. 켜면 제목 · 화살표 · 버튼 없이 `body-bold` 한 줄 높이에 막대(114×16 · `gray-200` · `rounded-6` · pulse)만 그림. optional이라 비파괴 | [components/header-bar.md](./components/header-bar.md) |
| DOTOLI-365 | InfoField `size`(md 기본 · sm) 추가. sm은 라벨 `label` 14 · 값 `label-semibold` 14(세로형은 `body-semibold` 16) · 가로형 상하 여백 0으로 행 높이 27 → 20. 고정주문 변경 이력 카드처럼 행이 많은 곳용. `labelWidth`(px)는 라벨 래퍼에 `style={{ minWidth }}` — **클래스 문자열로 받으면 소스에 없는 값이 조용히 안 먹어서** `style`로 바꿈. 가로형은 라벨-값 간격 `gap-[16px]` · 값 `text-right`(줄바꿈돼도 오른쪽 기준선 유지, Figma RIGHT와 같음) · 라벨 래퍼 `shrink-0`(빼면 긴 값 옆에서 「사 / 유」로 쪼개짐). 스타일 상수를 레이아웃용(`INFO_FIELD_LAYOUT_STYLES`)과 레이아웃 × 크기용(`INFO_FIELD_SIZE_STYLES`)으로 나눔. `InfoFieldLayoutStyles`에서 `VALUE_VARIANT`가 빠진 것은 타입 변경이나 소비 앱 import 0건 | [components/info.md](./components/info.md) |
| DOTOLI-366 | InfoField `value`를 `string`에서 `ReactNode`로 넓힘. 사용처는 비즈파트너 고객앱 주문 관리 변경 이력 카드(BP-204)로, 「5박스 ➔ 4박스」의 바뀐 뒤 값만 `blue-500`으로 칠함. `theme` 축이 없어 `[&_strong]:` 대신 쓰는 쪽이 `Typography` `color`로 칠함. DOTOLI-362처럼 사용처 없이 열었다가 되돌린 경우와 달리 실제 소비처가 있음. 타입을 넓히기만 해 비파괴 | [components/info.md](./components/info.md) |
| DOTOLI-368 | OrderNotiCollapse `type`을 `label`(문구) · `theme`(색, `primary` · `yellow` · `red`)으로 나눔. 비즈파트너 고객앱 변경 이력 시안의 세부 유형 라벨용. 긴 유형명 · 등록일시는 말줄임 대신 줄바꿈하고 높이를 `min-h-[62px]`로 늘림. `type`과 관련 상수 · 타입을 지운 파괴적 변경(소비처 고객앱 1곳) | [components/order.md](./components/order.md) |
| DOTOLI-370 | BottomTab에 `hiddenValues`(`readonly BottomTabValue[]`) 추가. 고객앱이 ver2 전까지 거래내역 탭을 숨기려는 용도로, 시안 `830:162`처럼 남은 탭이 `flex-1`로 폭을 나눔. `hrefs`를 `Partial`로 풀어 숨긴 탭 경로를 빼도 되고, 경로가 없는 탭은 그리지 않음. `value` · `onTabSelect` 타입은 그대로(제네릭으로 좁히는 안은 접음, 12/03 사용자 결정). optional 추가 · 타입 완화라 비파괴 | [components/bottom-tab.md](./components/bottom-tab.md) |
| DOTOLI-373 | `CalendarDayButton`에 `label` · `labelTheme`(`default` · `primary` · `gray`) · `hasLabelSlot`, `Calendar`에 `dateLabels` 추가. 네이버 캘린더처럼 칸은 48 그대로 두고 숫자를 올려 아래 10px 라벨 자리를 둠. 라벨 색은 숫자 색을 따르고 강조는 기본 · 휴일 상태에서만, 선택은 흰색 · 비활성은 숫자 색. 오늘 판정은 소비 앱. 타이포 토큰 `caption-xs`(10 · 500 · 행간 1) 신설. 라벨이 없으면 기존과 같아 소비 앱 영향 없음 | [components/calendar.md](./components/calendar.md) |
| DOTOLI-371 | 체크박스 + 인라인 문구 한 줄 `LabelCheckbox` 추가. 소비처는 비즈파트너 고객앱 BP-254 회원 탈퇴 안내 페이지(시안 `877:86`). CLAUDE.md 「폼 컨트롤 공통」 6번대로 `Checkbox`에 `label`을 열지 않고 `CheckboxBase` · `CheckboxIcon`을 조립한 별도 컴포넌트로 뺌. 28px 체크 + 8px + `body-semibold` `gray/700`, 문구 클릭 토글, 히트 영역 확장. DS 라이브러리 심볼 없음. 비파괴 | [components/checkbox.md](./components/checkbox.md) |
| DOTOLI-374 | 네이버 캘린더처럼 `dateOnly` 칸 숫자를 라벨 유무와 상관없이 늘 올려 둠(위 정렬 + `pt-[6px]`, 라벨 자리 13 상시, 주 묶음 `mt-[6px]` 상시). 라벨 없는 달력도 숫자가 6.5 올라가는 시각 변경. `hasLabelSlot` 제거, `CALENDAR_WEEKS_LABEL_SLOT_STYLE`은 `CALENDAR_WEEKS_STYLE`에 합침. 파괴적 변경이나 소비 앱 사용처 0건 | [components/calendar.md](./components/calendar.md) |
| DOTOLI-375 | `ConfirmModal`에 `children` 추가. 설명과 버튼 사이에 있을 때만 렌더(`px-[20px] pt-[8px]` · 세로 `gap-[8px]`, Figma 슬롯 실측). Figma `hasContent`는 prop으로 열지 않고 `children` 유무로 흡수. `description`을 `string`에서 `ReactNode`로 넓힘(인라인 요소만). 비파괴 | [components/confirm-modal.md](./components/confirm-modal.md) |
| DOTOLI-376 | `Toaster`를 단일 슬롯 큐에서 스택으로. 새 장이 맨 아래 · 간격 8 · 버튼 있는 장(D)만 최대 3장, 넘친 D는 대기, 나머지는 제한 없이 바로. 생성 함수 전부 `id?`를 받고 같은 id 는 제자리 갱신(등장 모션 없이 타이머만 재시작), 닫히는 중이면 되살림. 장마다 타이머, 빠지면 `transform`으로 자리 채움. 「A 중 새 A 최신만」 · 「A 중 D 제거」 규칙 폐기. 시그니처는 추가만이나 동작 변경 | [components/toast.md](./components/toast.md) |
| DOTOLI-377 | `SelectionItem` · `ActionSelectionItem` 카드 `h-[56px]` → `min-h-[56px] py-[14px]`, 라벨 `truncate` → `whitespace-pre-line break-keep wrap-break-word`. `InputField` `select`만 틀 `min-h-[70px]` · 내용 `min-h-[46px]`, 값 줄을 흐름 배치(`pt-[19px]` · `justify-end`)로 바꾸고 값 · 플레이스홀더 `truncate` → `whitespace-pre-line break-keep wrap-break-word`. 한 줄은 56 · 70 그대로, 두 줄이면 80.2 · 95.2. 배지 · 캐럿은 세로 가운데. prop 변화 없는 기본 동작 변경 | [components/selection-item.md](./components/selection-item.md) · [components/input.md](./components/input.md) |
| DOTOLI-378 | `OrderBoxItem`에 선택 필드 `previous`(`OrderBoxQuantity`, `{ boxCount, unitCount }`) 추가. 있으면 「이전 ➔ 새」로 그리고 이전 값 · 화살표는 셀 색(`gray-800` · 잠김 `gray-500`), 새 값 `blue-600`, 0인 쪽은 「주문 없음」. `previous` 있는 줄은 `empty`로 흐리지 않음. 화살표 `aria-hidden` + `sr-only` 「에서」. 0 처리를 `generateOrderBoxQuantityLabel` 안으로 옮김. 비파괴 | [components/order.md](./components/order.md) |
| DOTOLI-379 | `CalendarDayButton`에 등록된 기간 막대 `markedType`(`none` · `start` · `middle` · `end` · `single`) · `markedLabel`, `Calendar`에 `markedRanges` 추가(Figma `1517:2801` · `1520:2842`). 막대 `gray/100` 높이 16 · 아래 2, 시작 · 하루짜리 칸은 날짜 라벨 대신 기간 글자(11 Medium, 토큰 밖), 비활성 칸에도 그림. 선택 배경이 막대를 덮어 선택 칸은 막대 · 라벨을 그리지 않음. 라벨 강조(`primary` · `gray`)를 비활성 칸에서도 지킴(오늘 회색 QA, 12/23 사용자 결정). 선택 칸 라벨 흰색 → 숨김은 동작 변경, 기간 막대는 비파괴 | [components/calendar.md](./components/calendar.md) |
| DOTOLI-380 | `OrderBoxQuantity.boxCount`를 `number \| null`로 넓힘. null(미주문)만 「주문 없음」 · `empty`(`gray-400`), 0은 「0박스」(개수 괄호 없음, 셀 색 `gray-800` · 잠김 `gray-500`), N은 「N박스 (M개)」. `previous`도 같은 규칙(「3박스 (150개) → 0박스」). `OrderInputCard` 패널도 같이 바뀜. 타입은 비파괴이나 0을 미주문으로 넘기던 소비 앱은 표시가 바뀌는 동작 변경 | [components/order.md](./components/order.md) |
| DOTOLI-381 | `SelectionItem` · `ActionSelectionItem`에 `hasBorder`(기본 `false`) 추가(Figma 세트 `128:474`의 새 축). 미선택 + `hasBorder`면 흰 배경에 1px `gray/200` `inset-ring`(`ItemCheckbox` 미선택 테두리와 같은 색). 선택 상태(`blue/100` · `blue/300`)는 `hasBorder`와 무관. 높이 56 그대로. 비파괴 | [components/selection-item.md](./components/selection-item.md) |
| DOTOLI-383 | `navigation` 행을 `justify-between` flex에서 3칸 grid(`1fr` · `auto` · `1fr`)로. 좌우 칸은 버튼이 없어도 그려서 타이틀이 행 전체 기준 가운데에 옴(뒤로만 · 닫기만이던 화면이 바뀌는 시각 변경, 둘 다 · 버튼 없음은 그대로). `HEADER_BAR_ROW_STYLE`에서 레이아웃 클래스를 `HEADER_BAR_ROW_LAYOUT_STYLE` · `HEADER_BAR_NAVIGATION_ROW_LAYOUT_STYLE`로 떼어냄(공개 상수 값 변경, 소비 앱 사용처 0건). API 그대로 | [components/header-bar.md](./components/header-bar.md) |

계획 단계에서만 의미가 있던 것(사전 점검 표 · 생성 파일 목록 · API 초안)은 실물 코드가 대신하므로 남기지 않았습니다.

---

## 전체 검증

```bash
pnpm install && pnpm biz build && pnpm biz lint && pnpm build && pnpm sb build
```

1. `apps/biz-ui/dist/`에 `index.es.js`, `index.d.ts` 생성
2. `pnpm sb dev` → `core/biz-ui/Foundations/Colors`에서 `` 토큰이 적용된 색상 확인
3. 같은 Storybook에서 `core/internal-ui/*` 기존 스토리 무변화 확인
4. 모바일 뷰포트(375px)에서 safe-area / dvh 유틸 동작 확인
5. main 머지 전 npm 이름·토큰 권한 확인 완료

---

## 범위 외

- React Native 셸 및 웹↔네이티브 브릿지 — 별도 레포
- 개별 컴포넌트 구현 — 세팅 완료 후 별도 계획
- 테스트 인프라 — 레포 전체에 `test` 태스크가 없어 biz-ui만 도입하면 정합성이 깨짐. 도입 시 별도 안건
