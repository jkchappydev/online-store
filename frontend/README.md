# online-store frontend

online-store 쇼핑몰 화면입니다. 빌드 결과는 정적 파일(`out/`)이며 운영 환경에서는 nginx가 제공하고 `/api` 요청을 백엔드로 전달합니다.

## 버전

| 항목 | 버전 |
|---|---|
| Node.js | 24.16.0 (LTS) |
| npm | 11.13.0 |
| Next.js | 16.5.3 |
| React | 19.3.1 |
| Tailwind CSS | 4.3.3 |

## 환경 요구사항

- Node.js 24 LTS
- make

## 설치

```sh
make setup
```

## 실행

```sh
cp .env.example .env.local   # 필요 시 백엔드 주소 변경
make dev
```

- 개발 서버 주소: http://localhost:3000
- `/api/**`, `/actuator/health` 요청은 `BACKEND_URL`(기본값 `http://localhost:8081`)로 전달됩니다.
- 백엔드 연결 상태는 http://localhost:3000/status 에서 확인합니다.

## 검증

```sh
make verify
```

ESLint, 타입 검사(`next typegen && tsc --noEmit`), 정적 export 빌드를 순서대로 실행합니다.
