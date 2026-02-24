"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FadeUp } from "./FadeUp";
import { withRef } from "@/lib/url";

interface CtaBreakProps {
  title: string;
  sub: string;
  ctaText: string;
  micro?: string | null;
}

function CtaBreakLink({ ctaText }: { ctaText: string }) {
  const searchParams = useSearchParams();
  const href = withRef("/test", searchParams);
  return (
    <Link
      href={href}
      className="inline-block rounded-full bg-[var(--accent)] px-9 py-4 font-heading text-base font-semibold text-white transition-all hover:bg-[var(--accent-dark)] hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(196,112,75,0.4)]"
    >
      {ctaText}
    </Link>
  );
}

export function CtaBreak({ title, sub, ctaText, micro }: CtaBreakProps) {
  return (
    <section className="bg-[var(--bg-warm)] py-14 text-center md:py-[70px]">
      <FadeUp>
        <h2 className="mb-4 font-heading text-[1.6rem] font-bold text-[var(--text)]">
          {title}
        </h2>
        <p className="mb-8 font-body text-[0.92rem] text-[var(--text-soft)]">
          {sub}
        </p>
        <Suspense fallback={null}>
          <CtaBreakLink ctaText={ctaText} />
        </Suspense>
        {micro && (
          <p className="mt-4 font-body text-[0.78rem] text-[var(--text-muted)]">
            {micro}
          </p>
        )}
      </FadeUp>
    </section>
  );
}
