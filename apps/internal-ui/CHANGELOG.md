# @bbodek/internal-ui

## 0.0.140

### Patch Changes

- cdb7c57: DOTOLI-384 internal-ui > Checkbox·Radio·Filter·Input > disabled·포커스 색 DS 기준 수정

## 0.0.139

### Patch Changes

- 5e89f8d: DOTOLI-367 릴리스 > npm Trusted Publishing(OIDC) 전환

  - 패키지 6개의 Trusted Publisher 설정은 publish 가 한 번 성공해야 확정된다. 전환 후 첫 릴리스에서 6개를 모두 올려 한 번에 검증한다

- Updated dependencies [5e89f8d]
  - @bbodek/hooks@0.0.112
  - @bbodek/utils@0.0.109

## 0.0.138

### Patch Changes

- 18c540f: DOTOLI-372 utils > internal-ui 의존 제거

  - `toast`·`Toaster` 는 `@bbodek/internal-ui` 에서 import 한다
  - `highlightText` 는 `@bbodek/internal-ui` 로 옮겼다. utils 에는 스타일 없는 `splitHighlightText` 만 남는다
  - `clipboard` 는 더 이상 토스트를 띄우지 않는다. 필요하면 `onSuccess`·`onError` 로 넘긴다

- Updated dependencies [18c540f]
  - @bbodek/utils@0.0.108
  - @bbodek/hooks@0.0.111

## 0.0.137

### Patch Changes

- a111b5c: DOTOLI-330 internal-ui > Table > theme 옵션 추가
  - @bbodek/utils@0.0.107
  - @bbodek/hooks@0.0.110

## 0.0.136

### Patch Changes

- 2191a08: DOTOLI-329 internal-ui Dialog footer slot props 추가
  - @bbodek/utils@0.0.106
  - @bbodek/hooks@0.0.109

## 0.0.135

### Patch Changes

- 2b277d9: DOTOLI-328 internal-ui > Filter > 입력 패널 선택 완료 버튼 하단 고정
  - @bbodek/utils@0.0.105
  - @bbodek/hooks@0.0.108

## 0.0.134

### Patch Changes

- 0ca4554: DOTOLI-327 internal-ui > Filter > 단일 날짜 값 형식 수정 및 선택 가능 기간 지원 추가
  - @bbodek/utils@0.0.104
  - @bbodek/hooks@0.0.107

## 0.0.133

### Patch Changes

- 6dfc927: DOTOLI-326 internal-ui > SearchSelect 옵션 목록 가상화 지원 추가
  - @bbodek/utils@0.0.103
  - @bbodek/hooks@0.0.106

## 0.0.132

### Patch Changes

- d34b0d3: DOTOLI-325 internal-ui > Tab > 다크 내비게이션 테마 추가
  - @bbodek/utils@0.0.102
  - @bbodek/hooks@0.0.105

## 0.0.131

### Patch Changes

- 6fbcae1: DOTOLI-324 internal-ui > searchSelect 옵션 검색 후 '전체'선택 수정
  - @bbodek/utils@0.0.101
  - @bbodek/hooks@0.0.104

## 0.0.130

### Patch Changes

- 07e7b83: DOTOLI-320 internal-ui > TableLoading 컬럼 폭 헤더 불일치 수정
  - @bbodek/utils@0.0.100
  - @bbodek/hooks@0.0.103

## 0.0.129

### Patch Changes

- 0439a0f: DOTOLI-308 internal-ui > Input > number 타입 휠 스크롤 값 변경 방지
  - @bbodek/utils@0.0.99
  - @bbodek/hooks@0.0.102

## 0.0.128

### Patch Changes

- b24f799: FE-49 internal-ui possibleConfirm → canConfirm
  - @bbodek/utils@0.0.98
  - @bbodek/hooks@0.0.101

## 0.0.127

### Patch Changes

- 7cea6b1: DOTOLI-302 dotoli > Filter > FilterSelectOptionCategory > disabled props 추가
  - @bbodek/utils@0.0.97
  - @bbodek/hooks@0.0.100

## 0.0.126

### Patch Changes

- c483fd4: FE-49 jsx-a11y 동작 유발 룰 warn 완화·SCREAMING boolean 상수 허용
  - @bbodek/utils@0.0.96
  - @bbodek/hooks@0.0.99

## 0.0.125

### Patch Changes

- 35ca485: DOTOLI-294 internal-ui ESLint 10 적용
- Updated dependencies [35ca485]
- Updated dependencies [35ca485]
  - @bbodek/hooks@0.0.98
  - @bbodek/utils@0.0.95

## 0.0.124

### Patch Changes

- 0d75571: DOTOLI-298 internal-ui·biz-ui tailwind-config deprecate 대응
  - @bbodek/utils@0.0.94
  - @bbodek/hooks@0.0.97

## 0.0.123

### Patch Changes

- e46aaf1: DOTOLI-276 InputFieldBase className props 전달 누락 건 수정
  - @bbodek/utils@0.0.93
  - @bbodek/hooks@0.0.96

## 0.0.122

### Patch Changes

- d51c5b1: DOTOLI-255 Calendar 5주 이상의 일자 미렌더링 버그 수정
- d51c5b1: DOTOLI-254 Calendar 날짜 선택·연도 이동 반응 지연 개선
  - @bbodek/utils@0.0.92
  - @bbodek/hooks@0.0.95

## 0.0.121

### Patch Changes

- a69cbd2: DOTOLI-252 Datepicker 모바일 레이아웃 틀어짐 수정
  - @bbodek/utils@0.0.91
  - @bbodek/hooks@0.0.94

## 0.0.120

### Patch Changes

- Updated dependencies [c149947]
  - @bbodek/utils@0.0.90
  - @bbodek/hooks@0.0.93

## 0.0.119

### Patch Changes

- 4727252: DOTOLI-251 Add Alert button option className
  - @bbodek/utils@0.0.89
  - @bbodek/hooks@0.0.92

## 0.0.118

### Patch Changes

- 85d8892: DOTOLI-240 internal-ui Tooltip hover 반응 지연 개선
  - @bbodek/utils@0.0.88
  - @bbodek/hooks@0.0.91

## 0.0.117

### Patch Changes

- 795a261: DOTOLI-221 InputSearch onEnter시 돋보기 버튼 숨김
  - @bbodek/utils@0.0.87
  - @bbodek/hooks@0.0.90

## 0.0.116

### Patch Changes

- 3294ed1: DOTOLI-216 TableInputCell 방향키 이동 버그 수정
  - @bbodek/utils@0.0.86
  - @bbodek/hooks@0.0.89

## 0.0.115

### Patch Changes

- e43c542: DOTOLI-211 TableInputCell disabled, padding style 변경
  - @bbodek/utils@0.0.85
  - @bbodek/hooks@0.0.88

## 0.0.114

### Patch Changes

- 3b07357: DOTOLI-210 MultiSearchSelect 트리거에서 값을 하나 삭제하면 전체가 삭제되는 버그 수정
  - @bbodek/utils@0.0.84
  - @bbodek/hooks@0.0.87

## 0.0.113

### Patch Changes

- 27637fe: DOTOLI-209 DynamicVirtualList itemsTotalCount 증가 시 스크롤이 최상단으로 초기화되는 버그 수정
  - @bbodek/utils@0.0.83
  - @bbodek/hooks@0.0.86

## 0.0.112

### Patch Changes

- 9943d2a: DOTOLI-208 OverlayLoading 스크롤 있을 경우에도 전체 덮을 수 있도록 수정
  - @bbodek/utils@0.0.82
  - @bbodek/hooks@0.0.85

## 0.0.111

### Patch Changes

- 4ca8b5b: TableInputCell bg color 변경
  - @bbodek/utils@0.0.81
  - @bbodek/hooks@0.0.84

## 0.0.110

### Patch Changes

- f156fc8: DOTOLI-207
  - @bbodek/utils@0.0.80
  - @bbodek/hooks@0.0.83

## 0.0.109

### Patch Changes

- a29cf58: DOTOLI-206 FileUploader isPending props 추가
  - @bbodek/utils@0.0.79
  - @bbodek/hooks@0.0.82

## 0.0.108

### Patch Changes

- e026175: Table Loading Component length, export 추가
  - @bbodek/utils@0.0.78
  - @bbodek/hooks@0.0.81

## 0.0.107

### Patch Changes

- a803443: tailwind 버전업 대응
- a803443: DOTOLI-203 테이블 Body, Head, Row 스타일 수정
  - @bbodek/utils@0.0.77
  - @bbodek/hooks@0.0.80

## 0.0.106

### Patch Changes

- 08fbc18: DOTOLI-205 convertUrlToFileData MIME 타입 수정
- Updated dependencies [08fbc18]
  - @bbodek/utils@0.0.76
  - @bbodek/hooks@0.0.79

## 0.0.105

### Patch Changes

- 9dfd839: FilterSelecOption props 누락 수정
  - @bbodek/utils@0.0.75
  - @bbodek/hooks@0.0.78

## 0.0.104

### Patch Changes

- 8849e82: DOTOLI-202 Filter type 확장
  - @bbodek/utils@0.0.74
  - @bbodek/hooks@0.0.77

## 0.0.103

### Patch Changes

- 8d6d3f5: DOTOLI-201 FormRepeater 스타일 수정
  - @bbodek/utils@0.0.73
  - @bbodek/hooks@0.0.76

## 0.0.102

### Patch Changes

- 60aa521: DOTOLI-201 FormRepeater overflow 스타일 수정
  - @bbodek/utils@0.0.72
  - @bbodek/hooks@0.0.75

## 0.0.101

### Patch Changes

- db4d12f: FormRepeater addDisabled 옵션 추가
  - @bbodek/utils@0.0.71
  - @bbodek/hooks@0.0.74

## 0.0.100

### Patch Changes

- dbd782e: DatePicker 주말 disabled 조건 추가
  - @bbodek/utils@0.0.70
  - @bbodek/hooks@0.0.73

## 0.0.99

### Patch Changes

- fef134a: DOTOLI-199 DatePicker > useWeekend 옵션 노출 (주말 선택 가능)
  - @bbodek/utils@0.0.69
  - @bbodek/hooks@0.0.72

## 0.0.98

### Patch Changes

- a01f98c: Select 방향키 이동 버그 수정
  - @bbodek/utils@0.0.68
  - @bbodek/hooks@0.0.71

## 0.0.97

### Patch Changes

- b96170e: DOTOLI-197 Filter option type 추가
  - @bbodek/utils@0.0.67
  - @bbodek/hooks@0.0.70

## 0.0.96

### Patch Changes

- d38be77: Add SearchSelect input 자동 포커스, 방향키 이동
  - @bbodek/utils@0.0.66
  - @bbodek/hooks@0.0.69

## 0.0.95

### Patch Changes

- 93434ae: 테이블 Input Cell 방향키 이동 기능 추가
  - @bbodek/utils@0.0.65
  - @bbodek/hooks@0.0.68

## 0.0.94

### Patch Changes

- 94d9fe6: Table 마지막 행 보더 처리 개선 (버추얼리스트/병합)
  - @bbodek/utils@0.0.64
  - @bbodek/hooks@0.0.67

## 0.0.93

### Patch Changes

- 910a8f2: Table 버추얼리스트에서 행 border-bottom 사라지는 문제 수정
  - @bbodek/utils@0.0.63
  - @bbodek/hooks@0.0.66

## 0.0.92

### Patch Changes

- d939864: isHighlighted hover style 추가
  - @bbodek/utils@0.0.62
  - @bbodek/hooks@0.0.65

## 0.0.91

### Patch Changes

- 1809f86: Add StepDialog slot props
  - @bbodek/utils@0.0.61
  - @bbodek/hooks@0.0.64

## 0.0.90

### Patch Changes

- bb5a1d3: DOTOLI-196 Table 다중 고정 및 배경, 글씨색 추가
  - @bbodek/utils@0.0.60
  - @bbodek/hooks@0.0.63

## 0.0.89

### Patch Changes

- Updated dependencies [bec8201]
  - @bbodek/utils@0.0.59
  - @bbodek/hooks@0.0.62

## 0.0.88

### Patch Changes

- b091650: DOTOLI-195 DynamicVirtualList 높이 재초기화 시 측정값 유실 이슈 수정

## 0.0.87

### Patch Changes

- c924484: DOTOLI-194 DynamicVirtualList StrictMode 본문 미렌더 이슈 수정
  - @bbodek/utils@0.0.58
  - @bbodek/hooks@0.0.61

## 0.0.86

### Patch Changes

- 665366e: DOTOLI-189 primary02 컬러값 변경
- 6eb01c6: DOTOLI-191 DatePicker format props 추가
  - @bbodek/utils@0.0.57
  - @bbodek/hooks@0.0.60

## 0.0.85

### Patch Changes

- 3d6d6b7: DOTOLI-190 FileUploader 문구 disabled 스타일 수정
  - @bbodek/utils@0.0.56
  - @bbodek/hooks@0.0.59

## 0.0.84

### Patch Changes

- ccc35fe: FileUploader padding update
  - @bbodek/utils@0.0.55
  - @bbodek/hooks@0.0.58

## 0.0.83

### Patch Changes

- 4352ca6: DOTOLI-188 FileUploader Component 문구 영역 추가
  - @bbodek/utils@0.0.54
  - @bbodek/hooks@0.0.57

## 0.0.82

### Patch Changes

- Updated dependencies [fe2ab28]
  - @bbodek/utils@0.0.53
  - @bbodek/hooks@0.0.56

## 0.0.81

### Patch Changes

- dad62d7: DOTOLI-185 InfoBadge Component 추가
  - @bbodek/utils@0.0.52
  - @bbodek/hooks@0.0.55

## 0.0.80

### Patch Changes

- 5bc8212: DOTOLI-186 TableLinkRow Component hover 효과 누락 수정
  - @bbodek/utils@0.0.51
  - @bbodek/hooks@0.0.54

## 0.0.79

### Patch Changes

- b5d2c76: DOTOLI-183 Radio Component selected 스타일 중앙정렬 이슈 수정
  - @bbodek/utils@0.0.50
  - @bbodek/hooks@0.0.53

## 0.0.78

### Patch Changes

- 296e348: DOTOLI-182 MultiSelect 공통 컴포넌트 분리, export
  - @bbodek/utils@0.0.49
  - @bbodek/hooks@0.0.52

## 0.0.77

### Patch Changes

- cc13ff2: DOTOLI-181 Button hover style disabled 시 제거
  - @bbodek/utils@0.0.48
  - @bbodek/hooks@0.0.51

## 0.0.76

### Patch Changes

- ac6fa79: DOTOLI-179 theme.css container 기준값 변경
- dc9a7bf: DOTOLI-163 DynamicVirtualList Component
- dc9a7bf: DOTOLI-171 VirtualList 공통 로직 분리
- 4d88a37: DOTOLI-181 Button hover, active style 미반영 이슈 수정
- 62d9f35: DOTOLI-180 AvatarBase Component export
  - @bbodek/utils@0.0.47
  - @bbodek/hooks@0.0.50

## 0.0.75

### Patch Changes

- 9f29893: DOTOLI-173 Dialog slot props 추가
- 9f29893: DOTOLI-170 VirtualList Component
  - @bbodek/utils@0.0.46
  - @bbodek/hooks@0.0.49

## 0.0.74

### Patch Changes

- 352c566: DOTOLI-176 InputFieldBase Component

  DOTOLI-174 InputRadioField Component

  DOTOLI-175 InputToggleField Component

  DOTOLI-177 InputCheckboxField Component

  InputSearch Button onEnter 분기 추가

  - @bbodek/utils@0.0.45
  - @bbodek/hooks@0.0.48

## 0.0.73

### Patch Changes

- c7516b8: DOTOLI-178 InputSearch onEnter 추가
  - @bbodek/utils@0.0.44
  - @bbodek/hooks@0.0.47

## 0.0.72

### Patch Changes

- e3e15d7: DOTOLI-169 Persona Profile name, description type 변경
  - @bbodek/utils@0.0.43
  - @bbodek/hooks@0.0.46

## 0.0.71

### Patch Changes

- Updated dependencies [d04d3b3]
- Updated dependencies [bf11677]
  - @bbodek/utils@0.0.42
  - @bbodek/hooks@0.0.45

## 0.0.70

### Patch Changes

- d68d449: DOTOLI-164 Preview useFileDataCleanUpEffect 로직 수정
- Updated dependencies [448a576]
  - @bbodek/utils@0.0.41
  - @bbodek/hooks@0.0.44

## 0.0.69

### Patch Changes

- 3c8a3c1: DOTOLI-167 Filter disabled 스타일 미적용 수정
  - @bbodek/utils@0.0.40
  - @bbodek/hooks@0.0.43

## 0.0.68

### Patch Changes

- f26e625: DOTOLI-159 SideSheet Component
  - @bbodek/utils@0.0.39
  - @bbodek/hooks@0.0.42

## 0.0.67

### Patch Changes

- df4133b: DOTOLI-162 RadioBase Component
  - @bbodek/utils@0.0.38
  - @bbodek/hooks@0.0.41

## 0.0.66

### Patch Changes

- 6c27ce3: DOTOLI-161 Input required 미노출 버그 수정
  - @bbodek/utils@0.0.37
  - @bbodek/hooks@0.0.40

## 0.0.65

### Patch Changes

- Updated dependencies [1499e4e]
  - @bbodek/utils@0.0.36
  - @bbodek/hooks@0.0.39

## 0.0.64

### Patch Changes

- 1201bae: DOTOLI-149 File Component
  - @bbodek/utils@0.0.35
  - @bbodek/hooks@0.0.38

## 0.0.63

### Patch Changes

- fe8fecf: DOTOLI-137 Preview Component
- Updated dependencies [fe8fecf]
  - @bbodek/hooks@0.0.37
  - @bbodek/utils@0.0.34

## 0.0.62

### Patch Changes

- d184619: DOTOLI-158 Filter Component 버튼, 스크롤 수정
  - @bbodek/utils@0.0.33
  - @bbodek/hooks@0.0.36

## 0.0.61

### Patch Changes

- 5ab512f: DOTOLI-157 Typography element dt, dd 추가
- Updated dependencies [919595e]
  - @bbodek/utils@0.0.32
  - @bbodek/hooks@0.0.35

## 0.0.60

### Patch Changes

- b3162f5: DOTOLI-156 TableLinkRow Component 추가
  - @bbodek/utils@0.0.31
  - @bbodek/hooks@0.0.34

## 0.0.59

### Patch Changes

- 7a8b50b: DOTOLI-155 ResponsibleStepDialog Component
  DOTOLI-154 StepFullScreenDialog Component
  DOTOLI-152 StepDialog Component
  - @bbodek/utils@0.0.30
  - @bbodek/hooks@0.0.33

## 0.0.58

### Patch Changes

- 09e9be2: DOTOLI-148 Input Label required mark gap 제거
  - @bbodek/utils@0.0.29
  - @bbodek/hooks@0.0.32

## 0.0.57

### Patch Changes

- 0ce31ab: DOTOLI-150 FileUploader Component
- Updated dependencies [0ce31ab]
  - @bbodek/hooks@0.0.31
  - @bbodek/utils@0.0.28

## 0.0.56

### Patch Changes

- ee7f1da: DOTOLI-147 Fix Table Loading component render error
  - @bbodek/utils@0.0.27
  - @bbodek/hooks@0.0.30

## 0.0.55

### Patch Changes

- e525f51: DOTOLI-147 Table Loading component mapper -> keys
  - @bbodek/utils@0.0.26
  - @bbodek/hooks@0.0.29

## 0.0.54

### Patch Changes

- d2e0de0: DOTOLI-147 Table Loading UI
  - @bbodek/utils@0.0.25
  - @bbodek/hooks@0.0.28

## 0.0.53

### Patch Changes

- 73040b6: DOTOLI-146 Table Empty UI
  - @bbodek/utils@0.0.24
  - @bbodek/hooks@0.0.27

## 0.0.52

### Patch Changes

- d38e661: FE-38 npm 패키지 RSC 보안 이슈 대응
- Updated dependencies [d38e661]
  - @bbodek/hooks@0.0.26
  - @bbodek/utils@0.0.23

## 0.0.51

### Patch Changes

- 462cd3a: internal-ui README.md 모노레포 세팅 가이드 추가
  - @bbodek/utils@0.0.22
  - @bbodek/hooks@0.0.25

## 0.0.50

### Patch Changes

- 7cf69d5: DOTOLI-144 prettier-config tailwind plugin 미적용 버그
- Updated dependencies [7cf69d5]
  - @bbodek/hooks@0.0.24
  - @bbodek/utils@0.0.21

## 0.0.49

### Patch Changes

- 4841fe2: DOTOLI-142 디렉터리 별 CI/CD
- Updated dependencies [4841fe2]
  - @bbodek/hooks@0.0.23
  - @bbodek/utils@0.0.20
