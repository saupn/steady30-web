"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FadeUp } from "./FadeUp";
import { withRef } from "@/lib/url";

function FinalCtaLink() {
  const searchParams = useSearchParams();
  const href = withRef("/test", searchParams);
  return (
    <Link
      href={href}
      className="inline-block rounded-[60px] bg-[var(--accent)] px-11 py-5 font-heading text-[1.1rem] font-bold text-white transition-all hover:bg-[var(--accent-dark)] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(196,112,75,0.35)]"
    >
      Đăng ký dùng thử 7 ngày miễn phí →
    </Link>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg)] py-20 md:py-[100px]">
      {/* Decorative gradient */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,112,75,0.06)_0%,transparent_70%)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-6 text-center md:px-7">
        <FadeUp>
          <p className="mb-4 font-heading text-base font-semibold uppercase tracking-[2.5px] text-[var(--accent)]">
            Bắt đầu hôm nay
          </p>
          <h2 className="mb-6 font-heading text-[clamp(2rem,4vw,2.6rem)] font-bold leading-tight text-[var(--text)]">
            Bạn đã đọc đến đây.
            <br />
            Nghĩa là bạn{" "}
            <span className="text-[var(--accent)]">thật sự muốn thay đổi.</span>
          </h2>
          <p className="mx-auto mb-9 max-w-[600px] font-body text-[1.05rem] leading-[1.7] text-[var(--text-soft)]">
            Steady30 không hứa thay đổi cuộc đời bạn trong 7 ngày.
            <br />
            Nhưng nếu bạn dành 30 phút mỗi ngày, và duy trì đủ lâu —
            <br />
            cơ thể sẽ thay đổi. Tính cách sẽ thay đổi. Cuộc sống cũng vậy.
          </p>
          <Suspense fallback={null}>
            <FinalCtaLink />
          </Suspense>
          <p className="mt-4 font-body text-[0.78rem] text-[var(--text-muted)]">
            100 người / đợt · Không cần thẻ tín dụng · Hủy bất cứ lúc nào
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
