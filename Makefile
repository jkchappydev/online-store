BACKEND := backend
FRONTEND := frontend

.PHONY: setup dev dev-frontend verify verify-backend verify-frontend

# 백엔드·프론트엔드 의존성 설치
setup:
	cd $(BACKEND) && ./gradlew dependencies --console=plain -q > /dev/null
	$(MAKE) -C $(FRONTEND) setup

# 백엔드 실행 (Docker Compose MySQL 자동 기동)
dev:
	cd $(BACKEND) && ./gradlew bootRun

# 프론트엔드 개발 서버 실행
dev-frontend:
	$(MAKE) -C $(FRONTEND) dev

# 전체 검증
verify: verify-backend verify-frontend

# 백엔드 테스트와 빌드
verify-backend:
	cd $(BACKEND) && ./gradlew clean build --console=plain

# 프론트엔드 정적 검사, 타입 검사, 빌드
verify-frontend:
	$(MAKE) -C $(FRONTEND) verify
