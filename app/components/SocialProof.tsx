"use client";

import { FadeUp } from "./FadeUp";

const stats = [
  {
    number: "94%",
    label: (
      <>
        thành viên vẫn tập
        <br />
        sau tuần đầu tiên
      </>
    ),
  },
  {
    number: "47",
    label: (
      <>
        ngày streak
        <br />
        trung bình
      </>
    ),
  },
  {
    number: "30'",
    label: (
      <>
        mỗi ngày
        <br />
        là đủ
      </>
    ),
  },
  {
    number: "0",
    label: (
      <>
        dụng cụ
        <br />
        cần thiết
      </>
    ),
  },
];

export function SocialProof() {
  return (
    <section className="bg-[var(--bg-warm)] py-14 md:py-[60px]">
      <div className="mx-auto max-w-[1100px] px-6 md:px-7">
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {stats.map((stat, i) => (
            <FadeUp key={i} delay={i * 0.05}>
              <div className="text-center">
                <p className="font-heading text-[2.2rem] font-bold text-[var(--accent)]">
                  {stat.number}
                </p>
                <p className="mt-2 font-body text-[0.82rem] leading-[1.4] text-[var(--text-soft)]">
                  {stat.label}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
