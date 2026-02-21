"use client";

import { FadeUp } from "./FadeUp";

export function VideoSection() {
  return (
    <section className="relative overflow-hidden bg-[#2C2420] py-20 md:py-[110px]">
      {/* Decorative gradient */}
      <div
        className="pointer-events-none absolute -top-[200px] -right-[200px] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(196,112,75,0.12)_0%,transparent_70%)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-6 md:px-7">
        <FadeUp className="text-center">
          <p className="mb-4 font-heading text-base font-semibold uppercase tracking-[2.5px] text-[#E8A98A]">
            Xem video giới thiệu
          </p>
          <h2 className="mb-6 font-heading text-[clamp(1.8rem,3.5vw,2.4rem)] font-bold leading-tight text-[#FBF7F2]">
            2 phút để hiểu tại sao
            <br />
            Steady30{" "}
            <span className="text-[var(--accent)]">khác hoàn toàn.</span>
          </h2>
          <p className="mx-auto mb-12 max-w-[600px] font-body text-[1rem] leading-[1.6] text-[rgba(251,247,242,0.55)]">
            Không phải bài tập mới. Không phải thử thách 30 ngày. Mà là hệ
            thống giúp bạn duy trì — trong nhiều tháng, nhiều năm.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="mx-auto max-w-[800px]">
            {/* TODO: Replace with YouTube/Vimeo embed */}
            <div
              className="group flex aspect-video flex-col items-center justify-center rounded-[20px] border border-[rgba(251,247,242,0.08)] bg-gradient-to-br from-[rgba(251,247,242,0.05)] to-[rgba(251,247,242,0.02)] transition-all hover:border-[rgba(196,112,75,0.4)] hover:bg-[rgba(196,112,75,0.05)]"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && null}
            >
              <button
                type="button"
                className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent)] shadow-[0_8px_40px_rgba(196,112,75,0.4)] transition-transform hover:scale-110"
                aria-label="Phát video"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-7 w-7 translate-x-0.5 text-white"
                  fill="currentColor"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <p className="mt-6 font-body text-[0.88rem] text-[rgba(255,255,255,0.5)]">
                Steady30 — Hệ thống giữ nhịp
              </p>
              <p className="mt-1.5 font-body text-[0.75rem] text-[rgba(255,255,255,0.3)]">
                2:18
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
