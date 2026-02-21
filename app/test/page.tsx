import type { Metadata } from "next";
import Link from "next/link";
import { TestSignupForm } from "./TestSignupForm";

export const metadata: Metadata = {
  title: "Đăng ký test 5 ngày Steady30",
  description:
    "Test 5 ngày là bước trải nghiệm trước khi tham gia Steady30 chính thức.",
};

export default function TestPage() {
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
        <h1 className="mb-4 font-heading text-[clamp(1.6rem,4vw,2.2rem)] font-bold text-[var(--text)]">
          Đăng ký test 5 ngày Steady30
        </h1>
        <p className="mb-10 font-body text-[1.05rem] leading-[1.7] text-[var(--text-soft)]">
          Test 5 ngày là bước trải nghiệm trước khi tham gia Steady30 chính
          thức. Trong 5 ngày, bạn sẽ tập khoảng 30 phút mỗi ngày, xác nhận hoàn
          thành mỗi ngày và điền feedback cuối đợt. Đây không phải đăng ký tự
          do. Chúng tôi sẽ chọn những người phù hợp và nghiêm túc cho mỗi đợt
          Test.
        </p>

        <TestSignupForm />
      </main>
    </div>
  );
}
