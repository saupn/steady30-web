"use client";

import { FadeUp } from "./FadeUp";

const testimonials = [
  {
    badge: "🔥 78 ngày streak",
    quote:
      '"Lần đầu tiên trong đời mình duy trì tập luyện được hơn 2 tháng. Không phải vì bài tập quá hay, mà vì mình không muốn phá vỡ chuỗi ngày liên tiếp."',
    initials: "TH",
    name: "Thu Hà",
    role: "Nhân viên văn phòng, 28 tuổi",
  },
  {
    badge: "🔥 120 ngày streak",
    quote:
      '"Mình là mẹ bỉm sữa, con nhỏ 8 tháng. Mình tưởng không thể tập gì được. Nhưng 30 phút lúc con ngủ trưa — hóa ra là đủ. 4 tháng rồi mình chưa bỏ ngày nào."',
    initials: "ML",
    name: "Mai Linh",
    role: "Mẹ bỉm sữa, 31 tuổi",
  },
  {
    badge: "🔥 95 ngày streak",
    quote:
      '"Mình từng rất ghét phòng gym. Steady30 cho mình tập tại nhà, không ai nhìn, không ai judge. Giờ mình xuống 5kg và quan trọng hơn — mình tin mình có thể duy trì."',
    initials: "PN",
    name: "Phương Ngọc",
    role: "Kinh doanh online, 34 tuổi",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[var(--bg)] py-20 md:py-[110px]">
      <div className="mx-auto max-w-[1100px] px-6 md:px-7">
        <FadeUp className="text-center">
          <p className="mb-4 font-heading text-base font-semibold uppercase tracking-[2.5px] text-[var(--accent)]">
            Câu chuyện thật
          </p>
          <h2 className="mb-6 font-heading text-[clamp(1.8rem,3.5vw,2.4rem)] font-bold leading-tight text-[var(--text)]">
            Họ cũng từng bỏ cuộc.
            <br />
            Cho đến khi có{" "}
            <span className="text-[var(--accent)]">Steady30.</span>
          </h2>
        </FadeUp>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <FadeUp key={i} delay={i * 0.08}>
              <div className="rounded-[22px] border border-[rgba(44,36,32,0.04)] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(44,36,32,0.06)] md:p-8">
                <span className="mb-4 inline-block rounded-full bg-[rgba(196,112,75,0.08)] px-3.5 py-1 font-heading text-[0.75rem] font-bold text-[var(--accent)]">
                  {t.badge}
                </span>
                <p className="mb-5 font-body text-[0.92rem] italic leading-[1.7] text-[var(--text-soft)]">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--sage-light)] font-heading text-[0.75rem] font-bold text-[var(--sage-dark)]">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-heading text-[0.88rem] font-semibold text-[var(--text)]">
                      {t.name}
                    </p>
                    <p className="font-body text-[0.78rem] text-[var(--text-muted)]">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
