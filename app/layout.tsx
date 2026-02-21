import type { Metadata } from "next";
import Script from "next/script";
import { Suspense } from "react";
import { Montserrat, Lora } from "next/font/google";
import GA4RouteTracker from "./_components/GA4RouteTracker";
import "./globals.css";

const gaId = process.env.NEXT_PUBLIC_GA_ID;

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700", "800"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Steady30 — Hệ thống duy trì tập luyện 30 phút mỗi ngày",
  description:
    "Steady30 không phải app tập luyện. Steady30 là hệ thống duy trì giúp bạn tập 30 phút mỗi ngày — và không bỏ cuộc sau tuần đầu tiên.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${montserrat.variable} ${lora.variable} font-body antialiased`}
      >
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}
        <Suspense fallback={null}>
          <GA4RouteTracker />
        </Suspense>
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
