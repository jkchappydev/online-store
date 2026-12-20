import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-6 py-16">
      <h1 className="text-2xl font-semibold">online-store</h1>
      <p className="text-zinc-600 dark:text-zinc-400">쇼핑몰 화면은 기능 구현 단계에서 추가됩니다.</p>
      <Link href="/status" className="w-fit text-sm font-medium underline underline-offset-4">
        시스템 상태
      </Link>
    </main>
  );
}
