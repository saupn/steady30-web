import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { TestSuccessContent } from "./TestSuccessContent";

export const metadata: Metadata = {
  title: "Đăng ký thành công — Steady30",
  description: "Hoàn tất đăng ký Test 7 ngày bằng cách theo dõi Zalo OA và tham gia nhóm Facebook.",
};

export default function TestSuccessPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <header className="border-b border-[rgba(44,36,32,0.06)] bg-white">
        <div className="mx-auto flex max-w-[720px] items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="font-heading text-lg font-bold text-[var(--text)]"
          >
            <span className="text-[var(--accent)]">Steady</span>30
          </Link>
          <Link
            href="/"
            className="font-heading text-sm font-medium text-[var(--text-soft)] hover:text-[var(--accent)]"
          >
            ← Về trang chủ
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[720px] px-6 py-12 md:py-16">
        <Suspense fallback={<div className="font-body text-[var(--text-soft)]">Đang tải...</div>}>
          <TestSuccessContent />
        </Suspense>
      </main>
    </div>
  );
}
