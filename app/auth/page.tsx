import type { Metadata } from "next";
import { AuthPageContent } from "./AuthPageContent";

export const metadata: Metadata = {
  title: "Đăng ký / Đăng nhập — Steady30",
  description: "Tạo tài khoản hoặc đăng nhập vào Steady30.",
};

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="mx-auto max-w-[440px] px-6 py-16">
        <AuthPageContent />
      </div>
    </div>
  );
}
