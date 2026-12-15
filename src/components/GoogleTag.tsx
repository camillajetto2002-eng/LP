"use client";

import Script from "next/script";
import { siteConfig } from "@/config/site";

export function GoogleTag() {
  if (!siteConfig.googleTagId) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.googleTagId}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${siteConfig.googleTagId}');
        `}
      </Script>
    </>
  );
}
