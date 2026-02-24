"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { useAuth } from "@/app/components/AuthProvider";
import { getFirebaseDb } from "@/lib/firebaseClient";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://steady30.com";

export function AccountPageContent() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<{
    referralCode?: string;
    affiliate?: { status: string };
  } | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!user && !loading) {
      router.replace("/auth?mode=login&next=/account");
      return;
    }
    if (!user) return;
    const db = getFirebaseDb();
    if (!db) {
      setProfileLoading(false);
      return;
    }
    getDoc(doc(db, "users", user.uid))
      .then((snap) => {
        if (snap.exists()) setProfile(snap.data());
      })
      .finally(() => setProfileLoading(false));
  }, [user, loading, router]);

  if (loading) {
    return <div className="font-body text-[var(--text-soft)]">Đang tải...</div>;
  }
  if (!user) {
    return null;
  }

  const referralCode = profile?.referralCode ?? "";
  const referralLink = referralCode
    ? `${SITE_URL}/?ref=${encodeURIComponent(referralCode)}`
    : "";

  async function copyReferralLink() {
    if (!referralLink) return;
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignored
    }
  }

  return (
    <div className="rounded-[24px] border border-[rgba(44,36,32,0.06)] bg-white p-8 shadow-[0_20px_60px_rgba(44,36,32,0.06)]">
      <div className="mb-8 flex items-center gap-4">
        {user.photoURL ? (
          <Image
            src={user.photoURL}
            alt=""
            width={64}
            height={64}
            className="h-16 w-16 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent)]/20 font-heading text-2xl font-bold text-[var(--accent)]">
            {(user.displayName || user.email || "?")[0].toUpperCase()}
          </div>
        )}
        <div>
          <h1 className="font-heading text-xl font-bold text-[var(--text)]">
            {user.displayName || "Người dùng"}
          </h1>
          {user.email && (
            <p className="font-body text-[var(--text-soft)]">{user.email}</p>
          )}
        </div>
      </div>

      <section className="mb-8">
        <h2 className="mb-3 font-heading text-base font-bold text-[var(--text)]">
          Mã giới thiệu
        </h2>
        {profileLoading ? (
          <p className="font-body text-[var(--text-muted)]">Đang tải...</p>
        ) : referralCode ? (
          <div className="space-y-3">
            <p className="font-body text-[var(--text-soft)]">
              Mã của bạn: <strong className="text-[var(--text)]">{referralCode}</strong>
            </p>
            <p className="font-body text-sm text-[var(--text-muted)]">
              Link giới thiệu:
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={referralLink}
                className="flex-1 rounded-xl border border-[rgba(44,36,32,0.12)] bg-[var(--bg)] px-4 py-2.5 font-body text-sm text-[var(--text)]"
              />
              <button
                type="button"
                onClick={copyReferralLink}
                className="rounded-xl bg-[var(--accent)] px-4 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
              >
                {copied ? "Đã copy!" : "Copy"}
              </button>
            </div>
          </div>
        ) : (
          <p className="font-body text-[var(--text-muted)]">
            Mã giới thiệu đang được tạo...
          </p>
        )}
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-heading text-base font-bold text-[var(--text)]">
          Affiliate (sắp ra mắt)
        </h2>
        <p className="font-body text-[var(--text-muted)]">
          Trạng thái: {profile?.affiliate?.status ?? "none"}
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className="font-heading text-sm font-medium text-[var(--accent)] hover:underline"
        >
          ← Về trang chủ
        </Link>
        <Link
          href="/test"
          className="font-heading text-sm font-medium text-[var(--accent)] hover:underline"
        >
          Đăng ký Test 7 ngày →
        </Link>
      </div>
    </div>
  );
}
