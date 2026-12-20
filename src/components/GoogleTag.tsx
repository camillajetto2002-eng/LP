"use client";

import Script from "next/script";
import { siteConfig } from "@/config/site";

const GOOGLE_TAG_ID_REGEX = /^(G|AW|GT|DC)-[A-Z0-9-]+$/i;

export function GoogleTag() {
  if (!GOOGLE_TAG_ID_REGEX.test(siteConfig.googleTagId)) {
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
