"use client";

import { FadeUp } from "./FadeUp";

const problemCards = [
  {
    emoji: "😤",
    title: "Tuần đầu hừng hực, tuần hai biến mất",
    desc: "Đăng ký đầy hứng khởi. Tập 3-4 ngày nghiêm túc. Rồi một hôm bận — bỏ. Hôm sau mệt — bỏ tiếp. Tuần sau — quên luôn.",
  },
  {
    emoji: "📱",
    title: "Xem trăm video YouTube nhưng không tập đều",
    desc: "Video hay thì nhiều. Nhưng không ai nhắc, không ai hỏi 'hôm nay tập chưa?'. Bạn biết phải làm gì — nhưng không ai giữ nhịp.",
  },
  {
    emoji: "🏋️",
    title: "Ngại gym đến mức mua thẻ xong cũng không dám đi",
    desc: "Sợ bị nhìn. Sợ mình chưa đẹp. Sợ không biết dùng máy. Thẻ tập nằm trong ví, hết hạn lúc nào không hay.",
  },
  {
    emoji: "💸",
    title: "Thuê PT rồi cũng bỏ — quá đắt hoặc quá áp lực",
    desc: "Một buổi PT: 300-500K. 3 buổi/tuần = 4-6 triệu/tháng. Áp lực phải có kết quả nhanh. Mệt hay bận — mất tiền vô ích.",
  },
  {
    emoji: "😔",
    title: "Cảm thấy mình là người hay bỏ cuộc",
    desc: "Đây mới là vấn đề thật sự. Không phải cơ thể chưa thay đổi. Mà là sau mỗi lần bỏ, bạn tin thêm rằng 'mình không có kỷ luật'.",
  },
  {
    emoji: "⏰",
    title: "Bận đến mức không biết nhét thời gian tập ở đâu",
    desc: "Công việc, gia đình, deadline. 24 giờ không đủ. Chương trình 60-90 phút? Không khả thi. Bạn cần thứ gì đó vừa đủ.",
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="bg-white py-20 md:py-[110px]">
      <div className="mx-auto max-w-[1100px] px-6 md:px-7">
        <FadeUp className="text-center">
          <p className="mb-4 font-heading text-base font-semibold uppercase tracking-[2.5px] text-[var(--accent)]">
            Có phải bạn đang như thế này?
          </p>
          <h2 className="mb-16 font-heading text-[clamp(2rem,4vw,2.8rem)] font-bold leading-tight text-[var(--text)]">
            Bạn không thiếu quyết tâm.
            <br />
            Bạn đã thử đủ cách rồi.
            <br />
            <span className="text-[var(--accent)]">
              Nhưng lần nào cũng dừng lại.
            </span>
          </h2>
        </FadeUp>

        <div className="mx-auto grid max-w-[900px] gap-5 md:grid-cols-2 md:items-stretch">
          {problemCards.map((card, i) => (
            <FadeUp key={i} delay={i * 0.08} className="h-full">
              <div className="group flex h-full flex-col rounded-[20px] border-l-4 border-transparent bg-[var(--bg)] p-7 transition-all duration-300 hover:border-[var(--accent)] hover:translate-x-1 md:p-8">
                <p className="mb-3 text-[3rem]" aria-hidden>
                  {card.emoji}
                </p>
                <h3 className="mb-2 font-heading text-[1.02rem] font-bold text-[var(--text)]">
                  {card.title}
                </h3>
                <p className="font-body text-[0.9rem] leading-[1.65] text-[var(--text-soft)]">
                  {card.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.3}>
          <div className="mx-auto max-w-[640px] border-t border-[rgba(44,36,32,0.06)] pt-12">
            <p className="mb-6 font-heading text-[clamp(1.4rem,2.5vw,1.9rem)] font-bold leading-[1.4] text-[var(--text)]">
              Vấn đề không phải bạn{" "}
              <span className="text-[var(--accent)]">thiếu ý chí.</span>
              <br />
              Vấn đề là bạn chưa có{" "}
              <span className="text-[var(--accent)]">hệ thống giữ nhịp.</span>
            </p>
            <p className="font-body text-[0.95rem] leading-[1.7] text-[var(--text-soft)]">
              Bài tập ở khắp nơi. Kiến thức ở khắp nơi.
              <br />
              Nhưng không ai xây cho bạn một cơ chế để{" "}
              <strong className="font-semibold text-[var(--text)]">
                duy trì hành động mỗi ngày.
              </strong>
              <br />
              Cho đến bây giờ.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
