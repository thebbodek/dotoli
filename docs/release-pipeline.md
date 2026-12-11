# 릴리스 파이프라인

## 개요

main 에 changeset 파일(`.changeset/*.md`)이 있는 push 가 들어오면 [.github/workflows/release.yml](../.github/workflows/release.yml) 이 돈다. 순서는 install, build, `changeset version`, 버전 커밋 push, `changeset publish`, 태그 push, Slack 알림이다.

publish 인증은 npm Trusted Publishing(OIDC) 을 쓴다. 장기 npm 토큰을 두지 않는다. 워크플로가 GitHub 에서 받은 OIDC 토큰을 npm 이 검증하는데, 검증 대상은 사람 계정이 아니라 레포와 워크플로 파일이다. 그래서 fork 나 다른 레포에서 같은 워크플로를 돌려도 publish 되지 않는다.

레포와 패키지가 모두 public 이라 publish 할 때 provenance 가 자동으로 붙는다.

## Trusted Publisher 설정값

패키지마다 npmjs.com 의 패키지 Settings 안 Trusted Publisher 에서 등록한다. 여섯 개 모두 같은 값이다.

- Organization or user: `thebbodek`
- Repository: `dotoli`
- Workflow filename: `release.yml` (경로 없이 파일명만)
- Environment name: 비움
- Allowed actions: `npm publish` 체크 (현재 6개 모두 `npm stage publish` 도 함께 켜져 있다)

대상 패키지는 `@bbodek/biz-ui`, `@bbodek/internal-ui`, `@bbodek/hooks`, `@bbodek/utils`, `@bbodek/eslint-config`, `@bbodek/prettier-config` 여섯 개다.

등록할 때 걸리는 지점:

- npm 은 저장 시점에 값을 검증하지 않는다. 틀린 값은 publish 가 실패할 때 드러난다
- 새로 만든 설정은 2일 안에 첫 publish 가 성공해야 유지된다. 만료되면 지우고 다시 만들어야 한다
- 필드는 대소문자를 구분한다
- 패키지 `package.json` 의 `repository.url` 이 `https://github.com/thebbodek/dotoli` 와 정확히 같아야 한다
- 설정은 패키지당 10개까지, 기존 설정은 수정이 안 되므로 바꿀 때는 지우고 다시 만든다

## 전제 조건

- 러너 npm 은 11.x 로 고정한다. Node 22 번들 npm 은 10.x 라 OIDC 가 안 되고(11.5.1 이상 필요), npm 12 는 아래 EUNKNOWNCONFIG 때문에 publish 가 깨진다
- pnpm 10 의 `publish` 는 PATH 의 npm 을 그대로 호출한다. OIDC 교환은 npm 이 한다
- 워크플로 권한에 `id-token: write`
- GitHub 호스티드 러너만 지원한다. self-hosted 는 npm 이 받지 않는다
- `actions/setup-node` 에 `registry-url` 을 넣지 않는다. 넣으면 `NODE_AUTH_TOKEN` 이 빈 `.npmrc` 가 깔려서 404 가 난다
- 버전 태그(`@bbodek/biz-ui@0.0.87` 꼴)는 `changeset publish` 가 만든다. 버전 커밋을 push 하는 시점에는 없으므로 publish 뒤에 `git push origin --tags` 로 따로 올린다. 이걸 빼면 태그가 러너에만 남고 사라진다
- `release:build` 는 publish 대상 패키지를 전부 빌드한다. 직전 커밋에서 바뀐 패키지만 빌드하면, changeset 이 올리는 패키지와 빌드된 패키지가 어긋나 `dist` 없는 tarball 이 올라갈 수 있다. 무엇을 publish 할지는 changeset 이 정하므로 빌드 범위를 넓혀도 배포 대상은 그대로다

## 실패 복구

### E404 (PUT)

대개 Trusted Publisher 설정 불일치다. 패키지가 npm 에 이미 있어도 이 에러가 난다. 확인 순서는 org, repo, workflow 파일명(경로를 붙이지 않았는지), `id-token: write` 권한, `repository.url` 이다.

### EUNKNOWNCONFIG Unknown cli flag: --git-checks

러너 npm 이 12 이상일 때 난다. changesets 는 pnpm 워크스페이스에서 `pnpm publish --no-git-checks` 로 publish 하고, pnpm 10 은 그 플래그를 npm 에 그대로 넘긴다. npm 11 은 경고만 남기지만 npm 12 는 모르는 CLI 플래그를 거절한다. 워크플로의 npm 설치를 11.x 로 되돌린다. pnpm 을 11 이상으로 올리면 publish 가 npm 에 위임되지 않아 이 문제 자체가 없어지는데, 그쪽은 lockfile 마이그레이션이 따라온다.

### publish 는 성공했는데 레지스트리에 안 보일 때

`registry.npmjs.org` 메타데이터는 publish 직후 한동안 옛 버전을 그대로 돌려준다. `npm view` 나 레지스트리 JSON 으로 실패를 판단하면 안 된다. 성공 여부는 워크플로의 `Publish packages` 로그와 npmjs.com 패키지 페이지로 본다. changesets 는 성공한 publish 의 npm 출력을 삼키므로, 로그에 npm 쪽 메시지가 없는 것은 정상이다.

### 버전 커밋은 올라갔는데 publish 가 실패

워크플로는 `changeset version` 결과를 먼저 main 에 push 하고 그 다음에 publish 한다. publish 만 실패하면 npm 에 없는 버전이 main 과 태그에 남는다. 다음 릴리스의 changeset 이 그 버전 위에서 올라가므로, 원인을 고친 뒤 같은 커밋에서 publish 를 다시 돌려 npm 게시본과 main 참조 버전을 맞춘다.

### 수동 publish

OIDC 가 막혀 급히 올려야 하면 메인테이너가 로컬에서 2FA 로 publish 한다. 이 경로는 provenance 가 붙지 않는다. 패키지 설정을 "2FA 요구, 토큰 금지"로 바꾼 뒤에도 이 경로는 열려 있다.

## 토큰 폐기 (2026-12-10 완료)

OIDC 릴리스가 성공한 걸 확인하고 정리했다. 지금 dotoli 를 npm 에 올릴 수 있는 경로는 `thebbodek/dotoli` 의 release.yml 하나뿐이다.

- GitHub 레포 시크릿 `NPM_TOKEN` 삭제. 남은 시크릿은 `SLACK_WEBHOOK_URL` 뿐이다
- npm 계정의 granular access token 전부 폐기
- 패키지 6개의 Publishing access 를 "Require two-factor authentication and disallow bypass 2fa tokens" 로 변경

이 설정은 토큰 인증에만 걸린다. Trusted Publisher 로 들어오는 publish 는 영향을 받지 않는다. 패키지 설정 변경은 저장할 때마다 2FA 를 요구한다.

## 배경

npm 은 2FA 를 우회하는 granular access token 에서 직접 publish 권한을 걷어내는 일정을 2027년 1월로 잡았다. 그 뒤로 그런 토큰은 비공개 패키지 읽기와 staged publish 까지만 할 수 있고, staged publish 는 메인테이너가 2FA 로 승인해야 올라간다. write 권한 토큰 수명이 90일로 묶인 것도 같은 흐름이다.
