"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useAuth } from "./AuthProvider";
import { signOutUser } from "@/lib/authClient";

function AuthCtaButtonsInner() {
  const { user, loading } = useAuth();
  const searchParams = useSearchParams();
  const ref = searchParams?.get("ref");

  function authHref(mode: string) {
    const q = new URLSearchParams({ mode });
    if (ref) q.set("ref", ref);
    return `/auth?${q.toString()}`;
  }

  if (loading) return null;

  if (user) {
    return (
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <Link
          href="/account"
          className="rounded-full border-2 border-[var(--accent)] bg-transparent px-6 py-3 font-heading text-base font-semibold text-[var(--accent)] transition-all hover:bg-[var(--accent)] hover:text-white"
        >
          Tài khoản
        </Link>
        <button
          type="button"
          onClick={() => signOutUser()}
          className="rounded-full border border-[rgba(44,36,32,0.2)] bg-transparent px-6 py-3 font-heading text-base font-semibold text-[var(--text)] transition-colors hover:bg-[rgba(44,36,32,0.04)]"
        >
          Đăng xuất
        </button>
      </div>
    );
  }

  return (
    <div className="mt-4 flex flex-wrap justify-center gap-3">
      <Link
        href={authHref("signup")}
        className="rounded-full border-2 border-[var(--accent)] bg-transparent px-6 py-3 font-heading text-base font-semibold text-[var(--accent)] transition-all hover:bg-[var(--accent)] hover:text-white"
      >
        Đăng ký
      </Link>
      <Link
        href={authHref("login")}
        className="rounded-full border border-[rgba(44,36,32,0.2)] bg-transparent px-6 py-3 font-heading text-base font-semibold text-[var(--text)] transition-colors hover:bg-[rgba(44,36,32,0.04)]"
      >
        Đăng nhập
      </Link>
    </div>
  );
}

export function AuthCtaButtons() {
  return (
    <Suspense fallback={null}>
      <AuthCtaButtonsInner />
    </Suspense>
  );
}
