---
'@bbodek/biz-ui': patch
'@bbodek/internal-ui': patch
'@bbodek/hooks': patch
'@bbodek/utils': patch
'@bbodek/eslint-config': patch
'@bbodek/prettier-config': patch
---

DOTOLI-367 릴리스 > npm Trusted Publishing(OIDC) 전환

- 패키지 6개의 Trusted Publisher 설정은 publish 가 한 번 성공해야 확정된다. 전환 후 첫 릴리스에서 6개를 모두 올려 한 번에 검증한다
