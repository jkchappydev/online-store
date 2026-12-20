# online-store

서비스 성장에 따른 성능, 동시성, 대규모 트래픽 문제를 부하 테스트로 발견하고 해결 과정을 기록하는 쇼핑몰 프로젝트입니다.

설계 문서: [docs/specs/2026-12-20-initial-design.md](docs/specs/2026-12-20-initial-design.md)

## 구성

| 폴더 | 내용 |
|---|---|
| `backend/` | Spring Boot API 서버 |
| `docs/` | 설계 문서, 기술 의사결정 기록, 성능 리포트 |

## 버전

| 항목 | 버전 |
|---|---|
| Java | 21 |
| Spring Boot | 4.2.1 |
| Gradle (Wrapper) | 9.9.4 |
| MySQL | 8.4.13 (LTS) |

MySQL 9.7 LTS는 사용 중인 Flyway가 검증한 범위(9.4까지)를 벗어나 8.4 LTS를 선택했습니다.

## 환경 요구사항

- JDK 21
- Docker (로컬 MySQL 실행과 Testcontainers 테스트에 필요)
- make

## 설치

```sh
make setup
```

## 실행

```sh
make dev
```

`spring-boot-docker-compose`가 `backend/compose.yaml`의 MySQL 컨테이너를 자동으로 기동합니다.

기본 포트는 8081입니다. 상태 확인: `GET http://localhost:8081/actuator/health`

## 검증

```sh
make verify
```

테스트와 빌드를 함께 실행합니다.
