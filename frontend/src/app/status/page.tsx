"use client";

import { useCallback, useEffect, useState } from "react";

type HealthState = "checking" | "up" | "down";

const stateLabel: Record<HealthState, string> = {
  checking: "확인 중",
  up: "정상",
  down: "연결 실패",
};

const stateColor: Record<HealthState, string> = {
  checking: "bg-zinc-400",
  up: "bg-emerald-600",
  down: "bg-red-600",
};

export default function StatusPage() {
  const [state, setState] = useState<HealthState>("checking");
  const [checkedAt, setCheckedAt] = useState<string | null>(null);

  // 백엔드 health 엔드포인트 호출로 연결 상태 확인
  const check = useCallback(async () => {
    setState("checking");
    try {
      const response = await fetch("/actuator/health", { cache: "no-store" });
      const body = response.ok ? await response.json() : null;
      setState(body?.status === "UP" ? "up" : "down");
    } catch {
      setState("down");
    } finally {
      setCheckedAt(new Date().toLocaleString("ko-KR"));
    }
  }, []);

  useEffect(() => {
    // 마운트 직후 1회 상태 확인 (setState를 effect 본문에서 동기 호출하지 않도록 지연)
    const timer = setTimeout(check, 0);
    return () => clearTimeout(timer);
  }, [check]);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16">
      <h1 className="text-2xl font-semibold">시스템 상태</h1>
      <section className="flex flex-col gap-3 rounded-lg border border-zinc-200 p-5 dark:border-zinc-800">
        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-600 dark:text-zinc-400">백엔드 연결 상태</span>
          <span className="flex items-center gap-2 font-medium" aria-live="polite">
            <span className={`size-2 rounded-full ${stateColor[state]}`} aria-hidden="true" />
            {stateLabel[state]}
          </span>
        </div>
        {state === "down" && (
          <p className="text-sm text-red-700 dark:text-red-400">
            백엔드 서버에 연결하지 못했습니다. 서버 실행 상태를 확인해 주세요.
          </p>
        )}
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-zinc-500">{checkedAt ? `확인 일시 ${checkedAt}` : ""}</span>
          <button
            type="button"
            onClick={check}
            disabled={state === "checking"}
            className="shrink-0 whitespace-nowrap rounded-md border border-zinc-300 px-3 py-1.5 text-sm transition-colors hover:bg-zinc-100 active:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            다시 확인
          </button>
        </div>
      </section>
    </main>
  );
}
