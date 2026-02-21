"use client";

import { FadeUp } from "./FadeUp";

const forYouItems = [
  "Bạn muốn tập đều nhưng luôn bỏ sau vài tuần",
  "Bạn bận — chỉ có 30 phút mỗi ngày",
  "Bạn ngại phòng gym, muốn tập tại nhà",
  "Bạn cần hệ thống nhắc nhịp, không chỉ bài tập",
  "Bạn muốn thay đổi bền vững, không \"giảm 5kg rồi tăng lại 7kg\"",
  "Bạn muốn cộng đồng an toàn, không phán xét",
];

const notForYouItems = [
  "Bạn muốn giảm 10kg trong 2 tuần",
  "Bạn tìm chương trình tập siêu nặng, giáo án chuyên nghiệp",
  "Bạn đã rất kỷ luật và tập gym đều 5 buổi/tuần rồi",
  "Bạn muốn huấn luyện 1-1 với PT cá nhân",
  "Bạn chỉ muốn kết quả mà không muốn duy trì",
];

export function WhoForSection() {
  return (
    <section className="bg-white py-20 md:py-[110px]">
      <div className="mx-auto max-w-[1100px] px-6 md:px-7">
        <FadeUp className="text-center">
          <p className="mb-4 font-heading text-base font-semibold uppercase tracking-[2.5px] text-[var(--accent)]">
            Steady30 phù hợp với ai?
          </p>
          <h2 className="mb-16 font-heading text-[clamp(1.8rem,3.5vw,2.4rem)] font-bold leading-tight text-[var(--text)]">
            Rất phù hợp nếu bạn là...
            <br />
            Và{" "}
            <span className="text-[var(--accent)]">thẳng thắn</span> nếu bạn
            không phải.
          </h2>
        </FadeUp>

        <div className="mx-auto grid max-w-[900px] grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          <FadeUp delay={0.05}>
            <div>
              <h3 className="mb-6 flex items-center gap-2.5 font-heading text-[1.4rem] font-bold text-[var(--text)]">
                <span aria-hidden>✅</span>
                Dành cho bạn nếu...
              </h3>
              <ul className="flex flex-col gap-4">
                {forYouItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 shrink-0 text-base text-[var(--sage)]"
                      aria-hidden
                    >
                      ◉
                    </span>
                    <span className="font-body text-[0.92rem] leading-[1.6] text-[var(--text)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div>
              <h3 className="mb-6 flex items-center gap-2.5 font-heading text-[1.4rem] font-bold text-[var(--text)]">
                <span aria-hidden>✗</span>
                Không dành cho bạn nếu...
              </h3>
              <ul className="flex flex-col gap-4">
                {notForYouItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 shrink-0 text-base text-[var(--text-muted)]"
                      aria-hidden
                    >
                      ○
                    </span>
                    <span className="font-body text-[0.92rem] leading-[1.6] text-[var(--text)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
