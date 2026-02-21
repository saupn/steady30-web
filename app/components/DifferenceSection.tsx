"use client";

import { FadeUp } from "./FadeUp";

const comparisons = [
  {
    left: "Bài tập nhiều, không có nhịp",
    right: "30 phút/ngày, có hệ thống giữ nhịp",
  },
  {
    left: "Tập một mình, không ai biết",
    right: "Cộng đồng đồng hành, cùng đợt",
  },
  {
    left: "Mệt = bỏ buổi = bỏ luôn",
    right: "Mệt = tập nhẹ = vẫn giữ streak",
  },
  {
    left: "Đo bằng cân nặng → thất vọng",
    right: "Đo bằng streak → tự hào mỗi ngày",
  },
  {
    left: "Cần phòng gym, dụng cụ",
    right: "Tại nhà, 2m², không cần gì",
  },
  {
    left: "PT: 300-500K / buổi",
    right: "~30K / ngày — toàn bộ hệ thống",
  },
];

export function DifferenceSection() {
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
            So sánh
          </p>
          <h2 className="mb-16 font-heading text-[clamp(1.8rem,3.5vw,2.4rem)] font-bold leading-tight text-[#FBF7F2]">
            YouTube cho bạn bài tập.
            <br />
            <span className="text-[#E8A98A]">
              Steady30 cho bạn hệ thống.
            </span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="mx-auto max-w-[800px]">
            {/* Desktop: 3-column grid */}
            <div className="hidden md:block">
              {/* Header row */}
              <div className="mb-6 flex items-center border-b border-[rgba(251,247,242,0.08)] pb-4">
                <div className="flex-1 text-right font-heading text-[1.1rem] text-[rgba(251,247,242,0.5)]">
                  Cách cũ
                </div>
                <div className="flex w-[50px] items-center justify-center font-body text-[0.9rem] text-[rgba(251,247,242,0.4)]">
                  vs
                </div>
                <div className="flex-1 pl-4 font-heading text-[1.1rem] text-[#E8A98A]">
                  Steady30
                </div>
              </div>

              {comparisons.map((row, i) => (
                <div
                  key={i}
                  className="mb-4 flex items-center font-body text-[0.9rem]"
                >
                  <div className="flex-1 pr-4 text-right text-[rgba(251,247,242,0.35)]">
                    {row.left}
                  </div>
                  <div className="flex w-[50px] items-center justify-center text-[0.78rem] text-[#E8A98A]">
                    →
                  </div>
                  <div className="flex-1 pl-4 text-[rgba(251,247,242,0.85)]">
                    {row.right}
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile: stacked layout */}
            <div className="space-y-6 md:hidden">
              {comparisons.map((row, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <p className="font-body text-[0.9rem] text-[rgba(251,247,242,0.35)] line-through">
                    {row.left}
                  </p>
                  <p className="flex items-center gap-2 font-body text-[0.9rem] text-[rgba(251,247,242,0.9)]">
                    <span className="text-[#E8A98A]">→</span>
                    {row.right}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
