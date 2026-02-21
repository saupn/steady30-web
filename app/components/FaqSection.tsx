"use client";

import { useState } from "react";
import { FadeUp } from "./FadeUp";

const faqItems = [
  {
    q: "Mình chưa bao giờ tập thể dục, có theo được không?",
    a: "Hoàn toàn được. Steady30 được thiết kế cho người mới bắt đầu. Mỗi bài tập có 3 mức độ: Nhẹ, Vừa, và Đầy đủ. Bạn chọn mức phù hợp và tăng dần. Điều quan trọng không phải tập nặng bao nhiêu, mà là có xuất hiện mỗi ngày hay không.",
  },
  {
    q: "Mình rất bận, 30 phút mỗi ngày liệu có khả thi?",
    a: "30 phút là khoảng thời gian vừa đủ — không quá nhiều, không quá ít. Và nếu hôm nào thật sự bận, bạn có thể chọn bài tập Nhẹ 10-15 phút, hoặc Tối Thiểu 5 phút. Vẫn tính streak. Vì mục tiêu là duy trì nhịp, không phải kiệt sức.",
  },
  {
    q: "Khác gì so với xem video tập trên YouTube?",
    a: "YouTube cho bạn bài tập. Steady30 cho bạn hệ thống duy trì. Bao gồm: nhắc nhịp hàng ngày, streak tracker, cộng đồng đồng hành, phiên bản linh hoạt khi mệt. Đây là sự khác biệt giữa 'biết phải làm gì' và 'thực sự làm được mỗi ngày'.",
  },
  {
    q: "Có cần dụng cụ tập luyện gì không?",
    a: "Không cần. Tất cả bài tập sử dụng trọng lượng cơ thể, trong không gian nhỏ khoảng 2m². Bạn chỉ cần sàn nhà hoặc một tấm thảm yoga là đủ.",
  },
  {
    q: "Nếu mình bỏ lỡ một ngày thì sao?",
    a: "Cuộc sống không hoàn hảo — chúng tôi hiểu. Steady30 có Streak Freeze: 2 lần mỗi tháng, bạn có thể bảo toàn streak mà không cần tập. Và nếu streak bị đứt, hệ thống giúp bạn bắt đầu lại ngay — không trách móc, không áp lực.",
  },
  {
    q: "5 ngày miễn phí hoạt động thế nào?",
    a: "Bạn đăng ký và trải nghiệm TOÀN BỘ hệ thống Steady30 trong 5 ngày — bài tập, nhắc nhịp, cộng đồng, streak tracker. Không cần nhập thẻ tín dụng. Không tự động trừ tiền. Sau 5 ngày, bạn tự quyết định có muốn tiếp tục hay không.",
  },
  {
    q: "Có cam kết thời gian tối thiểu không?",
    a: "Không. Bạn có thể hủy bất cứ lúc nào. Nhưng chúng tôi tin rằng nếu bạn duy trì được 30 ngày đầu, bạn sẽ không muốn dừng lại — vì lúc đó streak đã trở thành thứ bạn muốn bảo vệ.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-white py-20 md:py-[110px]">
      <div className="mx-auto max-w-[1100px] px-6 md:px-7">
        <FadeUp className="text-center">
          <p className="mb-4 font-heading text-base font-semibold uppercase tracking-[2.5px] text-[var(--accent)]">
            Câu hỏi thường gặp
          </p>
          <h2 className="mb-16 font-heading text-[clamp(1.8rem,3.5vw,2.4rem)] font-bold leading-tight text-[var(--text)]">
            Bạn hỏi, chúng tôi{" "}
            <span className="text-[var(--accent)]">trả lời.</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="mx-auto max-w-[720px]">
            {faqItems.map((item, i) => (
              <div
                key={i}
                className="border-b border-[rgba(44,36,32,0.07)] last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                  className="flex w-full items-center justify-between border-none bg-transparent py-5 text-left text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                >
                  <span className="font-heading text-base font-semibold">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-heading text-lg transition-all duration-300 ${
                      openIndex === i
                        ? "bg-[var(--accent)] text-white rotate-45"
                        : "bg-[var(--bg)]"
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-[max-height] duration-400 ease-in-out"
                  style={{
                    maxHeight: openIndex === i ? "500px" : "0",
                  }}
                >
                  <p className="pb-5 font-body text-[0.92rem] leading-[1.7] text-[var(--text-soft)]">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
