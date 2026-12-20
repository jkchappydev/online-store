# 기술 의사결정 기록

---

## 빌드와 배포 방식 (frontend)

**결정:** Next.js 정적 export로 빌드하고 nginx로 제공, 같은 저장소의 `frontend/`에서 관리

**이유:**

- Node 서버가 없어 화면 렌더링 비용이 API 측정에 섞이지 않음
- 운영 대상이 nginx와 Spring Boot로 단순해짐
- API 변경과 화면 변경을 하나의 PR, 하나의 Git 태그로 비교 가능

**대안 비교:**

| 방식 | 차이 |
|---|---|
| Next.js 서버 렌더링 | SSR, Server Actions 사용 가능하나 Node 서버가 측정 경로와 운영 대상에 추가됨 |
| Thymeleaf | 배포 단위는 하나지만 렌더링 비용이 API 측정에 섞임 |
| 프론트엔드 별도 저장소 | 독립 배포에 유리하나 1인 프로젝트에서 이점이 적고 변경 이력이 나뉨 |

**고려사항:** SSR, Server Actions, 동적 라우트를 쓸 수 없어 상세 화면은 `/product?id=123`처럼 쿼리로 받아 클라이언트에서 조회

```mermaid
flowchart LR
  SRC["frontend/ 소스"] -->|next build| OUT["정적 파일 out/"]
  OUT -->|배포| N["Nginx"]
  B["Browser"] -->|"화면·API 요청"| N
  N -->|"/api/*"| S["Spring Boot"]
```

---

## 백엔드 API 연결 (frontend)

**결정:** `/api` 접두사 유지 및 Reverse Proxy 방식 적용

**이유:**

- 개발·운영 환경의 API 경로 통일
- 같은 도메인을 사용해 CORS 설정 불필요
- Refresh Token을 HttpOnly 쿠키로 다루기 쉬움
- 향후 API Gateway 전환 용이

**대안 비교:**

| 방식 | 차이 |
|---|---|
| 브라우저가 백엔드 주소를 직접 호출 | 프록시가 없지만 CORS 설정과 쿠키 도메인 관리가 필요함 |
| 프록시에서 `/api` 접두사 제거 | 백엔드 경로가 짧아지나 환경마다 호출 경로가 달라짐 |

**고려사항:**

- 개발·운영 프록시 설정의 일관성 유지 필요
- 정적 export에서는 rewrites가 동작하지 않아 개발 서버에서만 적용
- 부하 테스트는 nginx를 거치지 않고 Spring Boot를 직접 호출

```mermaid
flowchart TB
  subgraph dev["개발 환경"]
    B2["Browser"] --> R["Next.js Rewrites"]
    R -->|"/api/*"| S2["Spring Boot"]
  end
  subgraph prod["운영 환경"]
    B1["Browser"] --> N["Nginx"]
    N -->|"/*"| F["Next.js 정적 파일"]
    N -->|"/api/*"| S1["Spring Boot"]
  end
```
