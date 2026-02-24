"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAuth } from "./AuthProvider";
import { signOutUser } from "@/lib/authClient";

function getAuthHref(mode: string, ref: string | null): string {
  const q = new URLSearchParams({ mode });
  if (ref) q.set("ref", ref);
  return `/auth?${q.toString()}`;
}

export function AuthNav() {
  const { user, loading } = useAuth();
  const searchParams = useSearchParams();
  const ref = searchParams?.get("ref");

  if (loading) {
    return (
      <span className="font-body text-[0.75rem] text-[var(--text-muted)]">
        Đang tải...
      </span>
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-4">
        <Link
          href="/account"
          className="font-heading text-sm font-medium text-[var(--text-soft)] transition-colors hover:text-[var(--accent)]"
        >
          Tài khoản
        </Link>
        <button
          type="button"
          onClick={() => signOutUser()}
          className="font-heading text-sm font-medium text-[var(--text-soft)] transition-colors hover:text-[var(--accent)]"
        >
          Đăng xuất
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <Link
        href={getAuthHref("signup", ref)}
        className="font-heading text-sm font-medium text-[var(--text-soft)] transition-colors hover:text-[var(--accent)]"
      >
        Tạo tài khoản
      </Link>
      <Link
        href={getAuthHref("login", ref)}
        className="font-heading text-sm font-medium text-[var(--text-soft)] transition-colors hover:text-[var(--accent)]"
      >
        Đăng nhập
      </Link>
    </div>
  );
}
