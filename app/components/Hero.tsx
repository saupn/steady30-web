"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { withRef } from "@/lib/url";

const calendarDays = [
  { day: 5, status: "done" },
  { day: 6, status: "done" },
  { day: 7, status: "done" },
  { day: 8, status: "done" },
  { day: 9, status: "done" },
  { day: 10, status: "done" },
  { day: 11, status: "done" },
  { day: 12, status: "done" },
  { day: 13, status: "done" },
  { day: 14, status: "done" },
  { day: 15, status: "done" },
  { day: 16, status: "done" },
  { day: 17, status: "done" },
  { day: 18, status: "done" },
  { day: 19, status: "done" },
  { day: 20, status: "done" },
  { day: 21, status: "done" },
  { day: 22, status: "done" },
  { day: 23, status: "done" },
  { day: 24, status: "done" },
  { day: 25, status: "today" },
  { day: 26, status: "future" },
  { day: 27, status: "future" },
  { day: 28, status: "future" },
  { day: 29, status: "future" },
  { day: 30, status: "future" },
  { day: 31, status: "future" },
  { day: null, status: "empty" },
];

function HeroCta() {
  const searchParams = useSearchParams();
  const href = withRef("/test", searchParams);
  return (
    <>
      <Link
        href={href}
        className="rounded-full bg-[var(--accent)] px-9 py-4 font-heading text-base font-semibold text-white transition-all hover:bg-[var(--accent-dark)] hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(196,112,75,0.4)]"
      >
        Bắt đầu miễn phí (7 ngày)
      </Link>
      <p className="mt-3 font-body text-[0.9rem] text-[var(--text-soft)]">
        Trải nghiệm cấu trúc Steady30 trong 7 ngày.
      </p>
    </>
  );
}

function CalendarCell({ day, status }: { day: number | null; status: string }) {
  const base =
    "aspect-square flex items-center justify-center rounded-[10px] text-[0.72rem] font-heading font-medium";
  const variants: Record<string, string> = {
    done: "bg-[var(--sage-light)] text-[var(--sage-dark)] font-bold",
    today:
      "bg-[var(--accent)] text-white shadow-[0_4px_15px_rgba(196,112,75,0.3)]",
    future: "bg-[rgba(44,36,32,0.03)] text-[var(--text-muted)]",
    empty: "bg-transparent",
  };
  return (
    <div className={`${base} ${variants[status]}`}>{day ?? ""}</div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden pt-[140px] md:min-h-[90vh] md:pt-[160px]">
      {/* Video background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        >
          <source src="/assets/steady30_hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[var(--bg)]/45" />
      </div>

      {/* Decorative gradients */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-[var(--accent)] opacity-[0.08] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[350px] w-[350px] rounded-full bg-[var(--sage)] opacity-[0.08] blur-3xl"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-6 md:px-7">
        <div className="flex flex-col items-center gap-12 md:flex-row md:items-center md:gap-[60px]">
          {/* Left column - Content */}
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[rgba(196,112,75,0.15)] bg-[rgba(196,112,75,0.08)] px-4 py-2 font-heading text-[0.78rem] font-semibold"
              role="status"
            >
              <span
                className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]"
                aria-hidden
              />
              Đợt đăng ký mới — Giới hạn 100 người
            </div>

            <h1 className="mb-6 font-heading text-[clamp(2rem,6vw,3.4rem)] font-extrabold leading-[1.15] text-[var(--text)]">
              Bạn không thiếu bài tập.
              <br />
              <span className="text-[var(--accent)]">
                Bạn thiếu hệ thống giữ nhịp.
              </span>
            </h1>

            <p className="mb-8 max-w-[480px] font-body text-lg text-[var(--text-soft)]">
              Steady30 không phải app tập luyện. Steady30 là{" "}
              <strong className="font-semibold text-[var(--text)]">
                hệ thống duy trì
              </strong>{" "}
              giúp bạn tập 30 phút mỗi ngày — và không bỏ cuộc sau tuần đầu
              tiên.
            </p>

            <Suspense fallback={null}>
              <HeroCta />
            </Suspense>

            <p className="mt-6 font-body text-[0.82rem] text-[var(--text-muted)]">
              Không cần thẻ tín dụng. Không tự động trừ tiền.
            </p>
          </div>

          {/* Right column - Mockup card (hidden on mobile) */}
          <div className="relative hidden flex-1 md:block">
            <div className="relative rounded-[28px] bg-white p-9 shadow-[0_30px_80px_rgba(44,36,32,0.1)]">
              {/* Header row */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="font-body text-[0.85rem] text-[var(--text-muted)]">
                    Chào buổi sáng,
                  </p>
                  <p className="font-heading text-xl font-bold text-[var(--text)]">
                    Minh Anh
                  </p>
                </div>
                <div className="rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--coral)] px-4 py-2 font-heading text-sm font-semibold text-white">
                  🔥 47 ngày
                </div>
              </div>

              {/* Calendar grid */}
              <div className="mb-6 grid grid-cols-7 gap-1.5">
                {calendarDays.map((item, i) => (
                  <CalendarCell
                    key={i}
                    day={item.day}
                    status={item.status}
                  />
                ))}
              </div>

              {/* Workout card */}
              <div className="flex items-center gap-4 rounded-2xl bg-[var(--bg)] p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-[var(--accent)] to-[var(--accent-light)] text-white">
                  ▶
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-[0.9rem] font-semibold text-[var(--text)]">
                    Full Body Nhẹ Nhàng
                  </p>
                  <p className="font-body text-[0.78rem] text-[var(--text-muted)]">
                    30 phút · Không dụng cụ · Tại nhà
                  </p>
                </div>
                <button
                  type="button"
                  className="shrink-0 rounded-full bg-[var(--accent)] px-4 py-2 font-heading text-[0.82rem] font-semibold text-white"
                >
                  Bắt đầu
                </button>
              </div>
            </div>

            {/* Floating badges */}
            <div
              className="absolute -right-8 top-5 animate-[float_4s_ease-in-out_infinite] rounded-full bg-white px-4 py-2 shadow-[0_8px_30px_rgba(44,36,32,0.1)] font-heading text-[0.8rem] font-semibold"
              style={{ animationDelay: "0s" }}
            >
              💪 Mai Linh vừa hoàn thành!
            </div>
            <div
              className="absolute -left-10 bottom-20 animate-[float_4s_ease-in-out_infinite] rounded-full bg-white px-4 py-2 shadow-[0_8px_30px_rgba(44,36,32,0.1)] font-heading text-[0.8rem] font-semibold"
              style={{ animationDelay: "1.3s" }}
            >
              🔥 120 ngày streak
            </div>
            <div
              className="absolute -bottom-3 right-5 animate-[float_4s_ease-in-out_infinite] rounded-full bg-white px-4 py-2 shadow-[0_8px_30px_rgba(44,36,32,0.1)] font-heading text-[0.8rem] font-semibold"
              style={{ animationDelay: "2.6s" }}
            >
              ✨ +3 thành viên mới hôm nay
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
