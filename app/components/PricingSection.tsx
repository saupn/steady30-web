"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FadeUp } from "./FadeUp";
import { withRef } from "@/lib/url";

const features = [
  "Bài tập 30 phút mỗi ngày",
  "Hệ thống nhắc nhịp thông minh",
  "Streak tracker & hành vi",
  "Cộng đồng đồng hành kín",
  "Phiên bản linh hoạt theo thể trạng",
  "Phân tích hành vi cá nhân",
];

const priceMath = [
  {
    val: "~30K",
    lbl: (
      <>
        mỗi ngày cho
        <br />
        30 phút + hệ thống
      </>
    ),
  },
  {
    val: "1/10",
    lbl: (
      <>
        giá một buổi
        <br />
        tập với PT
      </>
    ),
  },
  {
    val: "365",
    lbl: (
      <>
        ngày có người
        <br />
        giữ nhịp cho bạn
      </>
    ),
  },
];

function PricingCtaLink() {
  const searchParams = useSearchParams();
  const href = withRef("/test", searchParams);
  return (
    <Link
      href={href}
      className="mb-3.5 flex w-full items-center justify-center rounded-[60px] bg-[var(--accent)] px-6 py-4 font-heading text-[1.05rem] font-bold text-white transition-all hover:bg-[var(--accent-light)] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(196,112,75,0.3)]"
    >
      Đăng ký dùng thử 7 ngày miễn phí →
    </Link>
  );
}

export function PricingSection() {
  const [selectedOption, setSelectedOption] = useState<1 | 2>(1);

  return (
    <section id="pricing" className="bg-[var(--bg)] py-20 md:py-[110px]">
      <div className="mx-auto max-w-[1100px] px-6 md:px-7">
        <FadeUp className="text-center">
          <p className="mb-4 font-heading text-base font-semibold uppercase tracking-[2.5px] text-[var(--accent)]">
            Một mức giá. Toàn bộ hệ thống.
          </p>
          <h2 className="mb-6 font-heading text-[clamp(1.8rem,3.5vw,2.4rem)] font-bold leading-tight text-[var(--text)]">
            Đầu tư cho sự{" "}
            <span className="text-[var(--accent)]">duy trì</span>
          </h2>
          <p className="mx-auto max-w-[600px] font-body text-[1rem] text-[var(--text-soft)]">
            Rẻ hơn một buổi tập với PT — nhưng bạn nhận được hệ thống giữ nhịp
            mỗi ngày, suốt nhiều tháng.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="mx-auto max-w-[680px] overflow-hidden rounded-[24px] shadow-[0_20px_60px_rgba(44,36,32,0.08)]">
            {/* Trial Banner */}
            <div
              className="relative overflow-hidden px-6 py-8 text-center md:px-10 md:py-[32px]"
              style={{
                background:
                  "linear-gradient(135deg, #C5D4BF, rgba(197,212,191,0.4))",
              }}
            >
              <div className="mb-4 inline-flex items-center gap-2">
                <span
                  className="h-[7px] w-[7px] rounded-full bg-[var(--sage)]"
                  style={{
                    animation: "pulse-sage 2s ease-in-out infinite",
                  }}
                  aria-hidden
                />
                <span className="rounded-full bg-white px-3.5 py-1 font-heading text-[0.76rem] font-bold uppercase text-[var(--sage-dark)]">
                  Giới hạn 100 người / đợt
                </span>
              </div>
              <h3 className="mb-2 font-heading text-[1.5rem] font-bold text-[var(--text)]">
                Dùng thử miễn phí 7 ngày
              </h3>
              <p className="font-body text-[0.88rem] text-[var(--text-soft)]">
                Trải nghiệm toàn bộ hệ thống Steady30 — bài tập, nhắc nhịp, cộng
                đồng. Không cần thẻ tín dụng.
              </p>
            </div>

            {/* Main Pricing */}
            <div className="bg-[#2C2420] px-6 py-9 text-[#FBF7F2] md:px-10 md:py-12">
              {/* Pricing Options */}
              <div className="mb-7 grid grid-cols-1 gap-4 md:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setSelectedOption(1)}
                  className={`relative rounded-[18px] border-2 px-5 py-6 text-center transition-all duration-300 ${
                    selectedOption === 1
                      ? "border-[#C4704B] bg-[rgba(196,112,75,0.08)]"
                      : "cursor-pointer border-[rgba(251,247,242,0.1)] bg-[rgba(251,247,242,0.05)] hover:border-[rgba(251,247,242,0.2)]"
                  }`}
                >
                  <p className="font-heading text-[0.82rem] font-medium text-[rgba(255,255,255,0.45)]">
                    Hàng tháng
                  </p>
                  <p className="mt-1 font-heading text-[2.2rem] font-bold">
                    890K{" "}
                    <span className="text-[0.78rem] font-normal text-[rgba(255,255,255,0.4)]">
                      VNĐ
                    </span>
                  </p>
                  <p className="mt-1 font-body text-[0.78rem] text-[rgba(255,255,255,0.3)]">
                    ~30K / ngày
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedOption(2)}
                  className={`relative rounded-[18px] border-2 px-5 py-6 text-center transition-all duration-300 ${
                    selectedOption === 2
                      ? "border-[#C4704B] bg-[rgba(196,112,75,0.08)]"
                      : "cursor-pointer border-[rgba(251,247,242,0.1)] bg-[rgba(251,247,242,0.05)] hover:border-[rgba(251,247,242,0.2)]"
                  }`}
                >
                  <span className="absolute -top-2.5 right-3 rounded-full bg-[var(--accent)] px-2.5 py-1 font-heading text-[0.68rem] font-bold text-white">
                    Tiết kiệm 270K
                  </span>
                  <p className="font-heading text-[0.82rem] font-medium text-[rgba(255,255,255,0.45)]">
                    3 tháng
                  </p>
                  <p className="mt-1 font-heading text-[2.2rem] font-bold">
                    2.400K{" "}
                    <span className="text-[0.78rem] font-normal text-[rgba(255,255,255,0.4)]">
                      VNĐ
                    </span>
                  </p>
                  <p className="mt-1 font-body text-[0.78rem] text-[rgba(255,255,255,0.3)]">
                    ~800K / tháng
                  </p>
                </button>
              </div>

              {/* Early Price Note */}
              <div className="mb-7 flex items-center gap-2.5 rounded-[12px] border border-[rgba(196,112,75,0.15)] bg-[rgba(196,112,75,0.08)] px-5 py-3.5">
                <span className="text-base" aria-hidden>
                  ⏳
                </span>
                <p className="font-body text-[0.82rem] text-[#E8A98A]">
                  Giá ưu đãi giai đoạn đầu. Sau 3 tháng, giá chính thức sẽ là
                  1.190.000 VNĐ/tháng.
                </p>
              </div>

              {/* Features */}
              <p className="mb-4 font-heading text-[0.72rem] font-bold uppercase tracking-[2px] text-[rgba(255,255,255,0.35)]">
                Bạn nhận được toàn bộ
              </p>
              <div className="mb-8 grid grid-cols-1 gap-3 md:grid-cols-2">
                {features.map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span
                      className="mt-0.5 shrink-0 text-[#E8A98A]"
                      aria-hidden
                    >
                      ✓
                    </span>
                    <span className="font-body text-[0.88rem] leading-[1.5] text-[rgba(255,255,255,0.75)]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Suspense fallback={null}>
                <PricingCtaLink />
              </Suspense>

              {/* Guarantee */}
              <p className="text-center font-body text-[0.78rem] text-[rgba(255,255,255,0.3)]">
                Không tự động trừ tiền. Bạn chủ động chọn tiếp tục sau 7 ngày.
              </p>
            </div>
          </div>

          {/* Price Math */}
          <div className="mx-auto mt-7 grid max-w-[680px] grid-cols-1 gap-4 md:grid-cols-3">
            {priceMath.map((item, i) => (
              <div
                key={i}
                className="rounded-[16px] border border-[rgba(44,36,32,0.04)] bg-white px-4 py-5 text-center"
              >
                <p className="font-heading text-[1.5rem] font-bold text-[var(--accent)]">
                  {item.val}
                </p>
                <p className="mt-2 font-body text-[0.78rem] leading-[1.5] text-[var(--text-soft)]">
                  {item.lbl}
                </p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
