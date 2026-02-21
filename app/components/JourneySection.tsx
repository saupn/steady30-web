"use client";

import { FadeUp } from "./FadeUp";

const timelineItems = [
  {
    dotBg: "#C4704B",
    number: "1",
    label: "Tuần 1-2",
    title: "Bạn bắt đầu quen với việc xuất hiện mỗi ngày",
    desc: "Chưa thấy thay đổi hình thể. Nhưng bạn bắt đầu có nhịp. Mỗi sáng mở app, tập 30 phút, check-in. Chuỗi streak bắt đầu: 7... 10... 14 ngày.",
  },
  {
    dotBg: "#D4856A",
    number: "2",
    label: "Tháng 1",
    title: "Tập trở thành thói quen — không cần 'cố gắng'",
    desc: "Bạn không còn phải vật lộn để bắt đầu. Nó tự nhiên như đánh răng. Cơ thể bắt đầu có tín hiệu thay đổi: ngủ ngon hơn, năng lượng tốt hơn, tinh thần sáng hơn.",
  },
  {
    dotBg: "#8B9E82",
    number: "3",
    label: "Tháng 3",
    title: "Cơ thể thay đổi rõ rệt. Bạn thấy mình khác.",
    desc: "Quần áo vừa hơn. Gương mặt tươi hơn. Nhưng quan trọng hơn — bạn bắt đầu nhận ra mình là người 'tập đều', không phải người 'hay bỏ cuộc' nữa.",
  },
  {
    dotBg: "#C9A96E",
    number: "4",
    label: "Tháng 6+",
    title: "Kỷ luật lan sang mọi khía cạnh cuộc sống",
    desc: "Bạn không còn tập vì muốn giảm cân. Bạn tập vì đó là con người bạn. Kỷ luật trong tập luyện bắt đầu ảnh hưởng sang công việc, giấc ngủ, dinh dưỡng, mọi thứ.",
  },
];

export function JourneySection() {
  return (
    <section id="journey" className="bg-white py-20 md:py-[110px]">
      <div className="mx-auto max-w-[1100px] px-6 md:px-7">
        <FadeUp className="text-center">
          <p className="mb-4 font-heading text-base font-semibold uppercase tracking-[2.5px] text-[var(--accent)]">
            Hành trình của bạn
          </p>
          <h2 className="mb-6 font-heading text-[clamp(1.8rem,3.5vw,2.4rem)] font-bold leading-tight text-[var(--text)]">
            Điều gì xảy ra khi bạn
            <br />
            <span className="text-[var(--accent)]">không bỏ cuộc?</span>
          </h2>
          <p className="mx-auto max-w-[600px] font-body text-[1rem] text-[var(--text-soft)]">
            Không phải kết quả thần kỳ. Mà là sự thay đổi từ từ, bền vững, đáng
            tin.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="relative mx-auto mt-16 max-w-[700px]">
            {/* Vertical line */}
            <div
              className="absolute left-[26.5px] top-0 bottom-0 w-[3px] rounded-[3px]"
              style={{
                background:
                  "linear-gradient(to bottom, #E8A98A, #C5D4BF, #C9A96E)",
              }}
              aria-hidden
            />

            <div className="flex flex-col gap-10">
              {timelineItems.map((item, i) => (
                <div
                  key={i}
                  className="relative flex gap-7 pl-4 md:gap-[28px] md:pl-0"
                >
                  <div
                    className="z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-heading text-[0.85rem] font-bold text-white"
                    style={{ backgroundColor: item.dotBg }}
                  >
                    {item.number}
                  </div>
                  <div className="flex-1 rounded-[18px] bg-[var(--bg)] p-7">
                    <p className="mb-2 font-heading text-[0.72rem] font-bold uppercase tracking-[1.5px] text-[var(--accent)]">
                      {item.label}
                    </p>
                    <h4 className="mb-2 font-heading text-[1.15rem] font-bold text-[var(--text)]">
                      {item.title}
                    </h4>
                    <p className="font-body text-[0.88rem] leading-[1.65] text-[var(--text-soft)]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
