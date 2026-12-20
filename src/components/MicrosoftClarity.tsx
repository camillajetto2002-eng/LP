"use client";

import Script from "next/script";
import { siteConfig } from "@/config/site";

const CLARITY_ID_REGEX = /^[a-zA-Z0-9]{5,32}$/;

export function MicrosoftClarity() {
  if (!CLARITY_ID_REGEX.test(siteConfig.clarityId)) {
    return null;
  }

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`
        (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "${siteConfig.clarityId}");
      `}
    </Script>
  );
}
