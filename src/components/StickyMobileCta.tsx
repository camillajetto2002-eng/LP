"use client";

import { useEffect, useState } from "react";
import { CtaButton } from "@/components/CtaButton";
import { siteConfig } from "@/config/site";

export function StickyMobileCta() {
  const [visible, setVisible] = useState(false);
  const [offerInView, setOfferInView] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 480);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const offerEl = document.getElementById("oferta");
    let observer: IntersectionObserver | undefined;

    if (offerEl && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          setOfferInView(entry.isIntersecting);
        },
        { threshold: 0.15 }
      );
      observer.observe(offerEl);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer?.disconnect();
    };
  }, []);

  if (!visible || offerInView) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-caramel/35 bg-espresso/95 px-4 py-3 shadow-[0_-8px_30px_rgba(0,0,0,0.4)] backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-serif text-lg leading-tight font-bold text-cream">
            {siteConfig.installmentsLabel}
          </p>
          <p className="text-[11px] font-medium text-caramel-light">
            ou {siteConfig.priceFormatted} à vista
          </p>
        </div>

        <CtaButton
          href={siteConfig.isExternalCheckout ? siteConfig.checkoutUrl : "#oferta"}
          trackCheckout={siteConfig.isExternalCheckout}
          size="md"
          label="Garantir Agora"
          className="!w-auto shrink-0 px-5"
        />
      </div>
    </div>
  );
}
