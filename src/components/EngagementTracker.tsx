"use client";

import { useEffect } from "react";
import { captureUtmParams, trackEngagementEvent } from "@/lib/tracking";

export function EngagementTracker() {
  useEffect(() => {
    captureUtmParams();

    let scrollTracked = false;
    const handleScroll = () => {
      if (scrollTracked) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const progress = window.scrollY / docHeight;
      if (progress >= 0.5) {
        scrollTracked = true;
        trackEngagementEvent("Scroll50");
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const timer = window.setTimeout(() => {
      trackEngagementEvent("TimeOnPage30s");
    }, 30000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
