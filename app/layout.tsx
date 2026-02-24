import type { Metadata } from "next";
import Script from "next/script";
import { Suspense } from "react";
import { Montserrat, Lora } from "next/font/google";
import { AuthProvider } from "./components/AuthProvider";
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
      <head>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1212887051006074');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>
      <body
        className={`${montserrat.variable} ${lora.variable} font-body antialiased`}
      >
        <noscript>
          <img
            height={1}
            width={1}
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1212887051006074&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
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
        <AuthProvider>
          <Suspense fallback={null}>
            <GA4RouteTracker />
          </Suspense>
          <div className="grain-overlay" aria-hidden="true" />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
