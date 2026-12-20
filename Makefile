BACKEND := backend

.PHONY: setup dev verify

# 백엔드 의존성 다운로드
setup:
	cd $(BACKEND) && ./gradlew dependencies --console=plain -q > /dev/null

# 백엔드 실행 (Docker Compose MySQL 자동 기동)
dev:
	cd $(BACKEND) && ./gradlew bootRun

# 백엔드 테스트와 빌드
verify:
	cd $(BACKEND) && ./gradlew clean build --console=plain
