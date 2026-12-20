# frontend 개발 지침

## 1. 구성

Next.js App Router 기반의 쇼핑몰 화면이며, 빌드 결과는 정적 파일로 nginx에서 제공한다.

- 저장소 루트의 `AGENTS.md`와 설계 문서를 함께 따른다.
- `output: "export"`를 사용하므로 Server Actions, Route Handler, 동적 라우트 등 서버가 필요한 기능을 사용하지 않는다.
- 동적 데이터는 클라이언트에서 `/api` 경로로 조회한다.
- 개발 서버에서는 `next.config.ts`의 rewrites가 `/api` 요청을 백엔드로 전달한다.

## 2. 작성 규칙

화면과 문구는 기업용 업무 시스템 기준으로 작성한다.

- 들여쓰기는 2칸을 사용한다.
- UI 문구는 공식적인 문체의 한국어로 작성한다.
- 검증은 `make verify`로 실행한다.

## 주의사항

- 아래 블록은 Next.js가 자동으로 관리하므로 수정하지 않는다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
