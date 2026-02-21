"use client";

import { FadeUp } from "./FadeUp";

const solutionPoints = [
  {
    emoji: "🔥",
    iconBg: "rgba(196,112,75,0.1)",
    title: "Streak — Chuỗi ngày tập liên tiếp",
    desc: "Mỗi ngày bạn tập = thêm 1 ngày vào chuỗi. Khi chuỗi dài lên, bạn không muốn phá vỡ nó. Tâm lý 'sợ mất' mạnh hơn 'muốn được' gấp 2 lần.",
  },
  {
    emoji: "🔔",
    iconBg: "rgba(139,158,130,0.15)",
    title: "Nhắc nhịp thông minh — Không phải spam",
    desc: "Hệ thống học thói quen của bạn. Nhắc đúng lúc bạn hay tập. Nhắc mạnh hơn khi bạn có dấu hiệu bỏ. Nhẹ nhàng hơn khi bạn đang ổn.",
  },
  {
    emoji: "🤝",
    iconBg: "rgba(201,169,110,0.12)",
    title: "Cộng đồng kín — An toàn, không phán xét",
    desc: "Không khoe body. Không so sánh cân nặng. Chỉ chia sẻ việc duy trì. 'Tôi đã tập hôm nay' — chỉ cần vậy thôi.",
  },
  {
    emoji: "🌿",
    iconBg: "rgba(212,133,106,0.12)",
    title: "Ngày nhẹ — Vì mệt không có nghĩa là bỏ",
    desc: "Mệt? Tập nhẹ 10 phút. Bận? Tập tối thiểu 5 phút. Vẫn tính 1 ngày streak. Vì duy trì nhịp quan trọng hơn cường độ.",
  },
];

const flowSteps = [
  {
    bg: "rgba(196,112,75,0.06)",
    numberBg: "#C4704B",
    title: "Nhận lời nhắc vào giờ bạn chọn",
    subtitle: "Hệ thống học thói quen của bạn",
  },
  {
    bg: "rgba(139,158,130,0.08)",
    numberBg: "#8B9E82",
    title: "Chọn mức độ: Đầy đủ / Nhẹ / Tối thiểu",
    subtitle: "30 phút, 15 phút, hoặc 5 phút — tuỳ bạn hôm nay",
  },
  {
    bg: "rgba(201,169,110,0.06)",
    numberBg: "#C9A96E",
    title: "Tập theo video hướng dẫn tại nhà",
    subtitle: "Không dụng cụ. Không phòng gym. Chỉ cần 2m².",
  },
  {
    bg: "rgba(212,133,106,0.06)",
    numberBg: "#D4856A",
    title: "Check-in. Streak +1. Cộng đồng chúc mừng.",
    subtitle: "Bạn vừa hoàn thành 1 ngày. Cảm giác này rất tuyệt.",
  },
];

export function SolutionSection() {
  return (
    <section className="bg-[var(--bg)] py-20 md:py-[110px]">
      <div className="mx-auto max-w-[1100px] px-6 md:px-7">
        <div className="flex flex-col gap-12 md:flex-row md:items-center md:gap-20">
          {/* Left column - Content */}
          <FadeUp className="flex-1">
            <p className="mb-4 font-heading text-base font-semibold uppercase tracking-[2.5px] text-[var(--accent)]">
              Giải pháp
            </p>
            <h2 className="mb-6 font-heading text-[clamp(1.8rem,3.5vw,2.4rem)] font-bold leading-tight text-[var(--text)]">
              Steady30 không bán bài tập.
              <br />
              Steady30 bán{" "}
              <span className="text-[var(--accent)]">khả năng duy trì.</span>
            </h2>
            <p className="mb-8 font-body text-[1.05rem] text-[var(--text-soft)]">
              30 phút mỗi ngày. Có hệ thống nhắc nhịp. Có cộng đồng đồng hành.
              Có cơ chế giữ bạn quay lại — ngay cả khi bạn muốn bỏ.
            </p>

            <div className="flex flex-col gap-6">
              {solutionPoints.map((point, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4"
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-[1.1rem]"
                    style={{ backgroundColor: point.iconBg }}
                  >
                    {point.emoji}
                  </div>
                  <div>
                    <h3 className="mb-1 font-heading text-[0.95rem] font-semibold text-[var(--text)]">
                      {point.title}
                    </h3>
                    <p className="font-body text-[0.88rem] leading-[1.6] text-[var(--text-soft)]">
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Right column - Diagram card */}
          <FadeUp delay={0.15} className="flex-1">
            <div className="rounded-[24px] bg-white p-7 shadow-[0_20px_60px_rgba(44,36,32,0.06)] md:p-10">
              <p className="text-center font-heading text-[1.1rem] font-medium text-[var(--text-soft)]">
                Cách Steady30 hoạt động mỗi ngày
              </p>
              <div className="mt-7 flex flex-col gap-4">
                {flowSteps.map((step, i) => (
                  <div key={i}>
                    <div
                      className="flex items-center gap-4 rounded-[14px] px-5 py-4"
                      style={{ backgroundColor: step.bg }}
                    >
                      <div
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-heading text-[0.82rem] font-bold text-white"
                        style={{ backgroundColor: step.numberBg }}
                      >
                        {i + 1}
                      </div>
                      <div>
                        <p className="font-heading text-[0.9rem] font-medium text-[var(--text)]">
                          {step.title}
                        </p>
                        <p className="font-body text-[0.78rem] text-[var(--text-soft)]">
                          {step.subtitle}
                        </p>
                      </div>
                    </div>
                    {i < flowSteps.length - 1 && (
                      <p className="py-0.5 text-center font-body text-[0.75rem] text-[var(--text-muted)]">
                        ↓
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
