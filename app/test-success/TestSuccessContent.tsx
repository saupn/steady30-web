"use client";

import { useSearchParams } from "next/navigation";

const ZALO_OA_LINK =
  process.env.NEXT_PUBLIC_ZALO_OA_LINK || "https://zalo.me/steady30";
const FACEBOOK_GROUP_URL =
  process.env.NEXT_PUBLIC_FACEBOOK_GROUP_URL || "https://www.facebook.com/groups/steady30";

export function TestSuccessContent() {
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref");

  return (
    <div className="rounded-[24px] border border-[rgba(44,36,32,0.06)] bg-white p-8 shadow-[0_20px_60px_rgba(44,36,32,0.06)] md:p-10">
      <h1 className="mb-6 font-heading text-[clamp(1.5rem,3vw,2rem)] font-bold text-[var(--text)]">
        Đăng ký đã được ghi nhận
      </h1>

      {ref && (
        <p className="mb-6 font-body text-[var(--text-soft)]">
          Đã ghi nhận đăng ký (mã: {ref}).
        </p>
      )}

      <p className="mb-6 font-body text-[1.05rem] leading-[1.7] text-[var(--text)]">
        <strong>Để hoàn tất đăng ký Test 5 ngày, vui lòng làm theo các bước sau:</strong>
      </p>

      <ol className="mb-8 list-decimal space-y-3 pl-5 font-body text-[var(--text)]">
        <li>
          <strong>Theo dõi và nhắn tin Zalo OA</strong> để hoàn tất xác nhận đăng ký.
        </li>
        <li>
          <strong>Tham gia nhóm Facebook</strong> để nhận thông báo và hỗ trợ.
        </li>
        <li>
          <strong>Chờ thông báo lịch</strong> — chúng tôi sẽ thông báo khi có đợt Test mới.
        </li>
      </ol>

      <div className="flex flex-col gap-4 sm:flex-row">
        <a
          href={ZALO_OA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex justify-center rounded-[60px] bg-[var(--accent)] px-6 py-4 font-heading text-base font-bold text-white transition-all hover:bg-[var(--accent-dark)]"
        >
          Theo dõi & Nhắn Zalo ngay
        </a>
        <a
          href={FACEBOOK_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex justify-center rounded-[60px] border-2 border-[var(--accent)] bg-transparent px-6 py-4 font-heading text-base font-bold text-[var(--accent)] transition-all hover:bg-[var(--accent)] hover:text-white"
        >
          Vào Facebook Group
        </a>
      </div>
    </div>
  );
}
