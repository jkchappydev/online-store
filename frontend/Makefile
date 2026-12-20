.PHONY: setup dev verify

# 의존성 설치 (잠금 파일 기준)
setup:
	npm ci

# 개발 서버 실행 (http://localhost:3000)
dev:
	npm run dev

# 정적 검사, 타입 검사, 정적 export 빌드
verify:
	npm run lint
	npm run typecheck
	npm run build
