# 작업 인수인계

## 현재 상태

- Phase 0 진행 중이다. 백엔드와 프론트엔드 골격을 생성했고 기능은 구현하지 않았다.
- 설계 문서 `docs/specs/2026-12-20-initial-design.md`는 방향과 원칙만 담은 확정본이며 갱신하지 않는다. 이후 결정은 `docs/decisions/`에 기록한다.

## 완료한 작업

- Spring Initializr로 `backend/` 생성 (Spring Boot 4.2.1, Java 21, Gradle Kotlin DSL)
- 의존성: Web MVC, Security, Data JPA, Flyway, Validation, Actuator, MySQL, Docker Compose 지원, Testcontainers
- 보안 설정: `/actuator/health`만 공개하고 나머지는 인증 필요
- JPA 설정: `ddl-auto=validate`, `open-in-view=false`
- 테스트: 컨텍스트 로딩, 헬스 체크 공개 여부, 인증 필요 여부
- `frontend/` 생성 (Next.js 16.5.3, React 19.3.1, Tailwind CSS 4.3.3, Node.js 24 LTS, npm)
- 프론트엔드 개발 서버는 `/api/**`, `/actuator/health`를 `BACKEND_URL`(기본 `http://localhost:8081`)로 전달하고, 빌드는 정적 export(`out/`)로 생성
- 백엔드 연결 확인 화면 `/status` 추가
- 루트 `make setup`, `make verify`가 백엔드와 프론트엔드를 함께 처리하고, `make dev-frontend`로 프론트엔드 개발 서버 실행
- 기술 의사결정 기록 규칙을 `AGENTS.md`에 추가하고 결정 기록 작성 (`docs/decisions/tech-decisions.md`)

## 설계 결정

- MySQL은 8.4.13 LTS를 사용한다. 9.7은 Flyway 검증 범위(9.4)를 벗어나 경고가 발생했다.
- 상태 확인은 별도 API 없이 Actuator health를 사용한다.
- 스키마는 Flyway로 관리하고 Hibernate는 검증만 한다.
- 프론트엔드는 모노레포에 두고 정적 export + 같은 도메인 `/api` 프록시를 사용한다. 백엔드 API는 `/api` 접두사 아래에 만든다(`docs/decisions/tech-decisions.md`).
- 모놀리식으로 시작하고 도메인 경계·의존 규칙(설계 문서 4장)을 지킨다. MSA 전환은 Phase 8에서 측정 근거가 있을 때만 점진적으로 검토한다(설계 문서 8장).

## 검증 결과

- `make verify`: 성공, 테스트 3건 통과
- 애플리케이션 기동 확인: 성공. `/actuator/health` 200(UP), 그 외 경로 403, Docker Compose MySQL 8.4 자동 기동 확인
- 기본 포트는 8081이다. 로컬의 다른 프로젝트(team-portal)가 8080을 사용한다
- `make verify-frontend`: 성공 (ESLint, 타입 검사, 정적 export 빌드)
- 프론트엔드 `/status` 화면: 백엔드 미실행 상태의 "연결 실패" 표시를 넓은·좁은 화면에서 Playwright로 확인. 백엔드 실행 중 "정상" 표시와 개발 서버 프록시(`/actuator/health` → 8081) 동작도 확인

## 다음 작업

1. (완료) GitHub 업로드: https://github.com/jkchappydev/online-store (public)
2. 기능 구현 순서 확정 후 첫 기능부터 기능 개발 절차에 따라 진행

## 주의사항

- 테스트 실행에는 Docker가 필요하다.
- `compose.yaml`의 DB 계정은 로컬 개발용이다. 로컬 MySQL 컨테이너의 호스트 포트는 13306으로 고정했다.
- IntelliJ에서 백엔드를 실행할 때 Working directory를 `backend/`로 지정해야 한다. 저장소 루트에서 실행하면 `backend/compose.yaml`을 찾지 못해 기동에 실패한다.
