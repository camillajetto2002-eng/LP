"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { appendUtmParams, trackInitiateCheckout } from "@/lib/tracking";

interface CtaButtonProps {
  label?: string;
  href?: string;
  trackCheckout?: boolean;
  fullWidth?: boolean;
  size?: "md" | "lg";
  className?: string;
  onLocalFallbackClick?: () => void;
}

export function CtaButton({
  label = "Quero atrair pedidos agora",
  href,
  trackCheckout = false,
  fullWidth = false,
  size = "lg",
  className = "",
  onLocalFallbackClick,
}: CtaButtonProps) {
  const baseHref = href ?? (trackCheckout ? siteConfig.checkoutUrl : "#oferta");
  const isExternal =
    trackCheckout &&
    siteConfig.isExternalCheckout &&
    baseHref.startsWith("http");

  const [resolvedHref, setResolvedHref] = useState(baseHref);

  useEffect(() => {
    if (isExternal) {
      setResolvedHref(appendUtmParams(baseHref));
    } else {
      setResolvedHref(baseHref);
    }
  }, [baseHref, isExternal]);

  const sizeClasses =
    size === "lg"
      ? "min-h-[56px] px-7 py-4 text-base sm:text-lg"
      : "min-h-[48px] px-5 py-3 text-sm sm:text-base";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (trackCheckout) {
      trackInitiateCheckout();
      if (!siteConfig.isExternalCheckout && onLocalFallbackClick) {
        e.preventDefault();
        onLocalFallbackClick();
        return;
      }
      if (isExternal) {
        setResolvedHref(appendUtmParams(baseHref));
      }
    }
  };

  return (
    <a
      href={resolvedHref}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onClick={handleClick}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-600 font-bold text-white shadow-[0_10px_28px_-6px_rgba(22,163,74,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-[0_14px_32px_-6px_rgba(21,128,61,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 active:translate-y-0 ${sizeClasses} ${
        fullWidth ? "w-full" : "w-full sm:w-auto"
      } ${className}`}
    >
      <span>{label}</span>
      <ArrowRight
        className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </a>
  );
}
