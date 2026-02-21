"use client";

import { FadeUp } from "./FadeUp";

const benefitCards = [
  {
    num: "01",
    title: (
      <>
        Bài tập 30 phút
        <br />
        mỗi ngày
      </>
    ),
    desc: "Video hướng dẫn chi tiết. 3 mức độ phù hợp mọi thể trạng. Không cần dụng cụ. Tập tại nhà, phòng ngủ, hay ban công.",
  },
  {
    num: "02",
    title: (
      <>
        Streak tracker —
        <br />
        Đếm chuỗi ngày
      </>
    ),
    desc: "Chuỗi ngày tập tăng lên mỗi ngày. Khi đủ dài, nó trở thành thứ bạn bảo vệ — không muốn đánh mất.",
  },
  {
    num: "03",
    title: (
      <>
        Hệ thống nhắc nhịp
        <br />
        thông minh
      </>
    ),
    desc: "Không phải alarm đơn giản. Hệ thống học giờ bạn hay tập, biết khi bạn sắp bỏ, nhắc đúng lúc.",
  },
  {
    num: "04",
    title: (
      <>
        Cộng đồng kín,
        <br />
        an toàn
      </>
    ),
    desc: "Nhóm đồng hành cùng đợt đăng ký. Không so sánh hình thể. Chỉ chia sẻ việc duy trì.",
  },
  {
    num: "05",
    title: (
      <>
        Linh hoạt —
        <br />
        Mệt vẫn tập được
      </>
    ),
    desc: "Ngày mệt? Tập nhẹ 10 phút. Ngày bận? Tối thiểu 5 phút. Vẫn tính streak.",
  },
  {
    num: "06",
    title: (
      <>
        Theo dõi hành vi —
        <br />
        Không phải cân nặng
      </>
    ),
    desc: "Steady30 đo số ngày duy trì, không phải số kg giảm. Hành vi đúng — kết quả sẽ đến.",
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="bg-[var(--bg)] py-20 md:py-[110px]">
      <div className="mx-auto max-w-[1100px] px-6 md:px-7">
        <FadeUp className="text-center">
          <p className="mb-4 font-heading text-base font-semibold uppercase tracking-[2.5px] text-[var(--accent)]">
            Bạn nhận được gì?
          </p>
          <h2 className="mb-6 font-heading text-[clamp(1.8rem,3.5vw,2.4rem)] font-bold leading-tight text-[var(--text)]">
            Không chỉ bài tập.
            <br />
            Mà là cả{" "}
            <span className="text-[var(--accent)]">hệ thống thay đổi.</span>
          </h2>
          <p className="mx-auto mb-16 max-w-[600px] font-body text-[1rem] text-[var(--text-soft)]">
            Mọi thứ được thiết kế để bạn duy trì — không phải để bạn thấy ấn
            tượng rồi bỏ.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          {benefitCards.map((card, i) => (
            <FadeUp key={i} delay={i * 0.06} className="h-full">
              <div className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[rgba(44,36,32,0.04)] bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(44,36,32,0.08)] md:p-9">
                {/* Top accent bar on hover */}
                <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-[0.4s] group-hover:scale-x-100" />
                <p className="mb-4 font-heading text-[2.5rem] font-bold leading-none text-[rgba(196,112,75,0.12)]">
                  {card.num}
                </p>
                <h3 className="mb-2.5 font-heading text-[1.15rem] font-bold text-[var(--text)]">
                  {card.title}
                </h3>
                <p className="flex-1 font-body text-[0.88rem] leading-[1.65] text-[var(--text-soft)]">
                  {card.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
