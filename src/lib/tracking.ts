import { siteConfig } from "@/config/site";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const UTM_STORAGE_KEY = "lp_brigadeiro_utms";

const TRACKED_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
  "wbraid",
  "gbraid",
  "src",
  "sck",
] as const;

type TrackedParamMap = Partial<Record<(typeof TRACKED_PARAMS)[number], string>>;

function readStoredUtms(): TrackedParamMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === "object") {
      return parsed as TrackedParamMap;
    }
  } catch {
    // Ignore storage errors in restricted browser modes
  }
  return {};
}

export function captureUtmParams(): TrackedParamMap {
  if (typeof window === "undefined") return {};

  const stored = readStoredUtms();
  const currentParams = new URLSearchParams(window.location.search);
  let hasChanges = false;

  for (const key of TRACKED_PARAMS) {
    const val = currentParams.get(key);
    if (val && stored[key] !== val) {
      stored[key] = val;
      hasChanges = true;
    }
  }

  if (hasChanges) {
    try {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Ignore storage errors in restricted browser modes
    }
  }

  return stored;
}

export function appendUtmParams(baseUrl: string): string {
  if (typeof window === "undefined") {
    return baseUrl;
  }

  let parsedTarget: URL;
  try {
    parsedTarget = new URL(baseUrl);
  } catch {
    return baseUrl;
  }

  if (parsedTarget.protocol !== "http:" && parsedTarget.protocol !== "https:") {
    return baseUrl;
  }

  const stored = readStoredUtms();
  const currentParams = new URLSearchParams(window.location.search);

  const merged: TrackedParamMap = { ...stored };
  for (const key of TRACKED_PARAMS) {
    const val = currentParams.get(key);
    if (val) {
      merged[key] = val;
    }
  }

  for (const key of TRACKED_PARAMS) {
    const val = merged[key];
    if (val && !parsedTarget.searchParams.has(key)) {
      parsedTarget.searchParams.set(key, val);
    }
  }

  // Padrao Kiwify / Hotmart / Cakto / Kirvano para atribuicao de origem
  if (merged.utm_source && !parsedTarget.searchParams.has("src")) {
    parsedTarget.searchParams.set("src", merged.utm_source);
  }

  if (merged.utm_campaign && !parsedTarget.searchParams.has("sck")) {
    parsedTarget.searchParams.set("sck", merged.utm_campaign);
  }

  return parsedTarget.toString();
}

export function trackViewContent() {
  if (typeof window === "undefined") return;

  if (typeof window.fbq === "function") {
    window.fbq("track", "ViewContent", {
      content_name: siteConfig.methodName,
      content_type: "product",
      value: siteConfig.price,
      currency: "BRL",
    });
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", "view_item", {
      currency: "BRL",
      value: siteConfig.price,
      items: [
        {
          item_name: siteConfig.methodName,
          price: siteConfig.price,
          quantity: 1,
        },
      ],
    });
  }
}

export function trackInitiateCheckout() {
  if (typeof window === "undefined") return;

  if (typeof window.fbq === "function") {
    window.fbq("track", "InitiateCheckout", {
      content_name: siteConfig.methodName,
      content_type: "product",
      value: siteConfig.price,
      currency: "BRL",
    });
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", "begin_checkout", {
      currency: "BRL",
      value: siteConfig.price,
      items: [
        {
          item_name: siteConfig.methodName,
          price: siteConfig.price,
          quantity: 1,
        },
      ],
    });

    if (siteConfig.googleAdsCheckoutLabel) {
      window.gtag("event", "conversion", {
        send_to: siteConfig.googleAdsCheckoutLabel,
        value: siteConfig.price,
        currency: "BRL",
      });
    }
  }
}

export function trackEngagementEvent(
  eventName: "Scroll50" | "TimeOnPage30s"
) {
  if (typeof window === "undefined") return;

  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", eventName, {
      content_name: siteConfig.methodName,
    });
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName.toLowerCase(), {
      event_category: "engagement",
      event_label: siteConfig.methodName,
    });
  }
}
