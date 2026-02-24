import type { Metadata } from "next";
import { AccountPageContent } from "./AccountPageContent";

export const metadata: Metadata = {
  title: "Tài khoản — Steady30",
  description: "Quản lý tài khoản và mã giới thiệu của bạn.",
};

export default function AccountPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="mx-auto max-w-[560px] px-6 py-16">
        <AccountPageContent />
      </div>
    </div>
  );
}
