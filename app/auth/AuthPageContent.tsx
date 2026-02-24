"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import {
  signInWithGoogle,
  signInWithEmail,
  signUpWithEmail,
} from "@/lib/authClient";
import { ensureUserDoc } from "@/lib/userProvisioning";

const AUTH_ERRORS: Record<string, string> = {
  "auth/email-already-in-use": "Email này đã được sử dụng. Vui lòng đăng nhập.",
  "auth/invalid-email": "Email không hợp lệ.",
  "auth/operation-not-allowed": "Phương thức đăng nhập chưa được bật.",
  "auth/weak-password": "Mật khẩu phải có ít nhất 6 ký tự.",
  "auth/user-disabled": "Tài khoản đã bị vô hiệu hóa.",
  "auth/user-not-found": "Không tìm thấy tài khoản với email này.",
  "auth/wrong-password": "Mật khẩu không đúng.",
  "auth/invalid-credential": "Email hoặc mật khẩu không đúng.",
  "auth/popup-closed-by-user": "Bạn đã đóng cửa sổ đăng nhập.",
  "auth/popup-blocked": "Cửa sổ đăng nhập bị chặn. Vui lòng cho phép popup.",
  "auth/cancelled-popup-request": "Đã hủy đăng nhập.",
  "auth/unauthorized-domain": "Tên miền chưa được cấp phép. Vui lòng thử trên steady30.com.",
  "auth/operation-not-supported-in-this-environment": "Trình duyệt không hỗ trợ đăng nhập Google.",
  "auth/account-exists-with-different-credential": "Email này đã đăng ký bằng phương thức khác. Vui lòng đăng nhập bằng email/mật khẩu.",
  "permission-denied": "Không có quyền truy cập. Vui lòng thử lại sau.",
};

function getErrorCode(e: unknown): string {
  if (e && typeof e === "object" && "code" in e) {
    const code = (e as { code: unknown }).code;
    return typeof code === "string" ? code : "";
  }
  return "";
}

function toErrorMessage(e: unknown, code: string): string {
  const mapped = AUTH_ERRORS[code];
  if (mapped) return mapped;
  const msg = e && typeof e === "object" && "message" in e && typeof (e as { message: unknown }).message === "string"
    ? (e as { message: string }).message
    : "";
  if (msg) return msg;
  return code ? `Lỗi: ${code}. Vui lòng thử lại.` : "Đã xảy ra lỗi. Vui lòng thử lại.";
}

function AuthFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const modeParam = searchParams?.get("mode") ?? "signup";
  const refParam = searchParams?.get("ref") ?? null;

  const [mode, setMode] = useState<"signup" | "login">(
    modeParam === "login" ? "login" : "signup"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGoogleAuth() {
    setError("");
    setLoading(true);
    try {
      const { user } = await signInWithGoogle();
      await ensureUserDoc(user, refParam);
      router.push("/account");
    } catch (e: unknown) {
      const code = getErrorCode(e);
      setError(toErrorMessage(e, code || "unknown"));
    } finally {
      setLoading(false);
    }
  }

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (mode === "signup") {
      if (password !== confirmPassword) {
        setError("Mật khẩu xác nhận không khớp.");
        return;
      }
      if (password.length < 6) {
        setError("Mật khẩu phải có ít nhất 6 ký tự.");
        return;
      }
    }
    setLoading(true);
    try {
      const fn = mode === "signup" ? signUpWithEmail : signInWithEmail;
      const { user } = await fn(email, password);
      await ensureUserDoc(user, refParam);
      router.push("/account");
    } catch (e: unknown) {
      const code = getErrorCode(e);
      setError(toErrorMessage(e, code || "unknown"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-[24px] border border-[rgba(44,36,32,0.06)] bg-white p-8 shadow-[0_20px_60px_rgba(44,36,32,0.06)]">
      <div className="mb-6 flex gap-2">
        <button
          type="button"
          onClick={() => setMode("signup")}
          className={`flex-1 rounded-xl py-3 font-heading text-sm font-semibold transition-colors ${
            mode === "signup"
              ? "bg-[var(--accent)] text-white"
              : "bg-[rgba(44,36,32,0.04)] text-[var(--text-soft)] hover:bg-[rgba(44,36,32,0.08)]"
          }`}
        >
          Đăng ký
        </button>
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`flex-1 rounded-xl py-3 font-heading text-sm font-semibold transition-colors ${
            mode === "login"
              ? "bg-[var(--accent)] text-white"
              : "bg-[rgba(44,36,32,0.04)] text-[var(--text-soft)] hover:bg-[rgba(44,36,32,0.08)]"
          }`}
        >
          Đăng nhập
        </button>
      </div>

      <button
        type="button"
        onClick={handleGoogleAuth}
        disabled={loading}
        className="mb-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[rgba(44,36,32,0.12)] bg-white py-3.5 font-heading text-sm font-semibold text-[var(--text)] transition-colors hover:bg-[rgba(44,36,32,0.02)] disabled:opacity-60"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        {mode === "signup" ? "Tiếp tục với Google" : "Đăng nhập với Google"}
      </button>

      <form onSubmit={handleEmailSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block font-heading text-sm font-medium text-[var(--text)]">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl border border-[rgba(44,36,32,0.12)] bg-[var(--bg)] px-4 py-3 font-body text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            placeholder="email@example.com"
          />
        </div>
        <div>
          <label className="mb-1 block font-heading text-sm font-medium text-[var(--text)]">
            Mật khẩu
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full rounded-xl border border-[rgba(44,36,32,0.12)] bg-[var(--bg)] px-4 py-3 font-body text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            placeholder="••••••••"
          />
        </div>
        {mode === "signup" && (
          <div>
            <label className="mb-1 block font-heading text-sm font-medium text-[var(--text)]">
              Xác nhận mật khẩu
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              className="w-full rounded-xl border border-[rgba(44,36,32,0.12)] bg-[var(--bg)] px-4 py-3 font-body text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
              placeholder="••••••••"
            />
          </div>
        )}
        {error && (
          <p className="font-body text-sm text-red-600">{error}</p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-[var(--accent)] py-4 font-heading text-base font-bold text-white transition-all hover:bg-[var(--accent-dark)] disabled:opacity-60"
        >
          {loading ? "Đang xử lý..." : mode === "signup" ? "Đăng ký" : "Đăng nhập"}
        </button>
      </form>

      <p className="mt-6 text-center font-body text-[0.82rem] text-[var(--text-muted)]">
        <Link href="/" className="text-[var(--accent)] hover:underline">
          ← Về trang chủ
        </Link>
      </p>
    </div>
  );
}

export function AuthPageContent() {
  return (
    <Suspense fallback={<div className="font-body text-[var(--text-soft)]">Đang tải...</div>}>
      <AuthFormInner />
    </Suspense>
  );
}
