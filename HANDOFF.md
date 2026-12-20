# 작업 인수인계

## 현재 상태

- Phase 0 진행 중이다. 백엔드 프로젝트 골격만 생성했고 기능은 구현하지 않았다.
- 설계 문서 `docs/specs/2026-12-20-initial-design.md`는 사용자 검토 대기 상태다.
- 프론트엔드(Next.js)는 생성하지 않았다.

## 완료한 작업

- Spring Initializr로 `backend/` 생성 (Spring Boot 4.2.1, Java 21, Gradle Kotlin DSL)
- 의존성: Web MVC, Security, Data JPA, Flyway, Validation, Actuator, MySQL, Docker Compose 지원, Testcontainers
- 보안 설정: `/actuator/health`만 공개하고 나머지는 인증 필요
- JPA 설정: `ddl-auto=validate`, `open-in-view=false`
- 테스트: 컨텍스트 로딩, 헬스 체크 공개 여부, 인증 필요 여부

## 설계 결정

- MySQL은 8.4.13 LTS를 사용한다. 9.7은 Flyway 검증 범위(9.4)를 벗어나 경고가 발생했다.
- 상태 확인은 별도 API 없이 Actuator health를 사용한다.
- 스키마는 Flyway로 관리하고 Hibernate는 검증만 한다.

## 검증 결과

- `make verify`: 성공, 테스트 3건 통과
- 애플리케이션 기동 확인: 성공. `/actuator/health` 200(UP), 그 외 경로 403, Docker Compose MySQL 8.4 자동 기동 확인
- 기본 포트 8080은 로컬에서 실행 중인 다른 프로젝트와 겹쳐, 기동 확인은 `SERVER_PORT=18080`으로 진행했다

## 다음 작업

1. 사용자의 설계 문서 검토와 승인
2. (완료) GitHub 업로드: https://github.com/jkchappydev/online-store (public)
3. 프론트엔드 프로젝트 생성 여부와 시점 결정
4. 기능 구현 순서 확정 후 첫 기능부터 기능 개발 절차에 따라 진행

## 주의사항

- 테스트 실행에는 Docker가 필요하다.
- `compose.yaml`의 DB 계정은 로컬 개발용이다.
- 다른 프로젝트가 8080을 쓰고 있으면 `SERVER_PORT` 환경변수로 포트를 바꿔 실행한다.
