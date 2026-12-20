import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const baseConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default function nextConfig(phase: string): NextConfig {
  // 개발 서버에서만 백엔드 요청 전달 (운영에서는 nginx가 담당)
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    const backendUrl = process.env.BACKEND_URL ?? "http://localhost:8081";
    return {
      ...baseConfig,
      async rewrites() {
        return [
          { source: "/api/:path*", destination: `${backendUrl}/api/:path*` },
          { source: "/actuator/health", destination: `${backendUrl}/actuator/health` },
        ];
      },
    };
  }

  // 빌드 시 nginx로 제공할 정적 파일 생성
  return { ...baseConfig, output: "export" };
}
