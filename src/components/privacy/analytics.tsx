"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { analyticsDisableKey, analyticsMeasurementId as measurementId } from "@/config/analytics";

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  [analyticsDisableKey]?: boolean;
};

function clearAnalyticsCookies() {
  const hostname = window.location.hostname;
  const parts = hostname.split(".");
  const domains = ["", ...parts.map((_, index) => parts.slice(index).join("."))];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

export function Analytics({ allowed, enabled }: { allowed: boolean; enabled: boolean }) {
  const pathname = usePathname();
  const hadConsent = useRef(false);
  useEffect(() => {
    const target = window as AnalyticsWindow;
    const consent = allowed && enabled;
    const wasAllowed = hadConsent.current;
    hadConsent.current = consent;
    target[analyticsDisableKey] = !consent;
    if (!consent) {
      if (wasAllowed) target.gtag?.("consent", "update", { analytics_storage: "denied" });
      clearAnalyticsCookies();
      return;
    }

    const gtag = target.gtag;
    if (!gtag) return;
    const pageLocation = window.location.origin + window.location.pathname;
    gtag("set", { page_location: pageLocation, page_referrer: "" });
    if (!wasAllowed) {
      gtag("consent", "update", { analytics_storage: "granted" });
      // Initial automatic views are disabled in the HEAD bootstrap. Send one
      // only when consent is granted, even if the external script is still loading.
      gtag("event", "page_view", { send_to: measurementId, page_location: pageLocation, page_referrer: "" });
    }
    // Later route views are owned by the container's enhanced measurement.

    const track = (name: string, parameters: Record<string, string> = {}) => {
      if (target[analyticsDisableKey]) return;
      gtag("event", name, {
        ...parameters, send_to: measurementId, page_location: pageLocation,
        language: document.documentElement.lang,
      });
    };
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.includes("#enquiry")) {
        const section = link.closest("section[id], header, footer");
        track("private_commission_click", { placement: section?.id || section?.tagName.toLowerCase() || "navigation" });
      } else if (href === "mailto:hello@bmygym.com") {
        track("contact_email_click");
      } else if (href === "#retreat-reservation") {
        const section = link.closest("section[id]");
        track("retreat_reservation_click", { placement: section?.id || "retreats_hero" });
      } else if (/^\/(?:en\/|de\/|es\/|fr\/|ru\/|it\/|ar\/)?retreats\/?$/.test(href)) {
        track("retreats_click");
      } else if (/^\/(?:en\/|de\/|es\/|fr\/|ru\/|it\/|ar\/)?private-consultation\/?$/.test(href)) {
        track("private_consultation_click");
      }
    }
    function onSuccess(event: Event) {
      const intent: unknown = event instanceof CustomEvent ? event.detail?.intent : undefined;
      if (intent !== "private-commission" && intent !== "retreat" && intent !== "private-consultation") return;
      track("generate_lead", { form_name: intent.replaceAll("-", "_") });
    }
    document.addEventListener("click", onClick);
    window.addEventListener("bmygym:enquiry-success", onSuccess);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("bmygym:enquiry-success", onSuccess);
    };
  }, [allowed, enabled, pathname]);
  return null;
}
