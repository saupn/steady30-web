"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "./AuthProvider";
import { AuthNav } from "./AuthNav";
import { signOutUser } from "@/lib/authClient";
import { withRef } from "@/lib/url";

function getAuthHref(mode: string, ref: string | null): string {
  const q = new URLSearchParams({ mode });
  if (ref) q.set("ref", ref);
  return `/auth?${q.toString()}`;
}

function NavbarCta() {
  const searchParams = useSearchParams();
  const href = withRef("/test", searchParams);
  return (
    <Link
      href={href}
      className="hidden rounded-full bg-[var(--accent)] px-6 py-2.5 font-heading text-sm font-semibold text-white transition-all hover:bg-[var(--accent-dark)] hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(196,112,75,0.35)] md:inline-flex"
    >
      Bắt đầu miễn phí
    </Link>
  );
}

function NavbarCtaMobile({ onClose }: { onClose: () => void }) {
  const searchParams = useSearchParams();
  const { user, loading } = useAuth();
  return (
    <div className="mt-4 flex flex-col gap-3">
      <Link
        href={withRef("/test", searchParams)}
        onClick={onClose}
        className="rounded-full bg-[var(--accent)] px-6 py-3 text-center font-heading font-semibold text-white"
      >
        Bắt đầu miễn phí
      </Link>
      {!loading && (
        <>
          {user ? (
            <>
              <Link href="/account" onClick={onClose} className="rounded-lg px-4 py-3 font-heading text-[var(--text)] hover:text-[var(--accent)]">
                Tài khoản
              </Link>
              <button type="button" onClick={() => { signOutUser(); onClose(); }} className="rounded-lg px-4 py-3 text-left font-heading text-[var(--text-soft)] hover:text-[var(--accent)]">
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <Link href={getAuthHref("signup", searchParams?.get("ref") ?? null)} onClick={onClose} className="rounded-lg px-4 py-3 font-heading text-[var(--text)] hover:text-[var(--accent)]">
                Tạo tài khoản
              </Link>
              <Link href={getAuthHref("login", searchParams?.get("ref") ?? null)} onClick={onClose} className="rounded-lg px-4 py-3 font-heading text-[var(--text)] hover:text-[var(--accent)]">
                Đăng nhập
              </Link>
            </>
          )}
        </>
      )}
    </div>
  );
}

const navLinks = [
  { label: "Vấn đề", href: "#problem" },
  { label: "Lợi ích", href: "#benefits" },
  { label: "Câu chuyện", href: "#testimonials" },
  { label: "Bảng giá", href: "#pricing" },
  { label: "Hỏi đáp", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(251,247,242,0.92)] backdrop-blur-[20px] shadow-[0_4px_20px_rgba(44,36,32,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-4 md:px-7">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/assets/s30logo.png"
            alt="Steady30"
            width={40}
            height={40}
            className="h-9 w-9 md:h-10 md:w-10"
          />
          <span className="font-heading text-xl font-bold tracking-tight md:text-[1.45rem]">
            <span className="text-[var(--text)]">Steady</span>
            <span className="text-[var(--accent)]">30</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-heading text-sm font-medium text-[var(--text-soft)] transition-colors hover:text-[var(--accent)]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Suspense fallback={null}>
            <NavbarCta />
          </Suspense>
          <div className="hidden md:block">
            <Suspense fallback={null}>
              <AuthNav />
            </Suspense>
          </div>

          {/* Hamburger - mobile only */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg md:hidden"
            aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileMenuOpen}
          >
            <span className="flex flex-col justify-center gap-1.5">
              <span
                className={`block h-0.5 w-6 origin-center bg-[var(--text)] transition-all duration-300 ${
                  mobileMenuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-6 bg-[var(--text)] transition-opacity duration-300 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-6 origin-center bg-[var(--text)] transition-all duration-300 ${
                  mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[65px] z-[999] bg-[var(--bg)]/98 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1 px-6 py-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 font-heading text-lg font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-warm)] hover:text-[var(--accent)]"
              >
                {link.label}
              </Link>
            ))}
            <Suspense fallback={null}>
              <NavbarCtaMobile onClose={closeMenu} />
            </Suspense>
          </nav>
        </div>
      )}
    </nav>
  );
}
