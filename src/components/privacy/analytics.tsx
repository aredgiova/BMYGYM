"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Destination published in the Google tag container supplied for this site.
const measurementId = "G-QNCNFY1QBB";
const googleTagId = "GTM-T82N642P";
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  "ga-disable-G-QNCNFY1QBB"?: boolean;
};
let initialized = false;
let hadConsent = false;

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
  useEffect(() => {
    const target = window as AnalyticsWindow;
    const consent = allowed && enabled;
    const newlyAllowed = consent && !hadConsent;
    hadConsent = consent;
    target["ga-disable-G-QNCNFY1QBB"] = !consent;
    if (!consent) {
      if (initialized) target.gtag?.("consent", "update", { analytics_storage: "denied" });
      clearAnalyticsCookies();
      return;
    }

    target.dataLayer ??= [];
    target.gtag ??= function () {
      // eslint-disable-next-line prefer-rest-params -- Google consumes the native arguments object as a tag command.
      target.dataLayer?.push(arguments);
    };
    const gtag = target.gtag;
    const pageLocation = window.location.origin + window.location.pathname;
    if (!initialized) {
      gtag("consent", "default", {
        analytics_storage: "granted", ad_storage: "denied",
        ad_user_data: "denied", ad_personalization: "denied",
      });
      // The container owns its destination. A legacy config command would
      // load another tag; set shared parameters before container initialization.
      gtag("set", {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: pageLocation, page_referrer: "",
      });
      gtag("js", new Date());
      const script = document.createElement("script");
      script.id = "bmygym-analytics";
      script.async = true;
      // One Google loader shares the existing dataLayer and gtag initialization.
      // Insert into HEAD only after the visitor has allowed analytics.
      script.src = `https://www.googletagmanager.com/gtm.js?id=${googleTagId}`;
      document.head.appendChild(script);
      initialized = true;
    } else {
      gtag("consent", "update", { analytics_storage: "granted" });
      // The existing container resumes without another initialization event.
      if (newlyAllowed) {
        gtag("event", "page_view", { send_to: measurementId, page_location: pageLocation, page_referrer: "" });
      }
    }
    gtag("set", { page_location: pageLocation, page_referrer: "" });
    // Initial and route page views are owned by the container's published
    // enhanced measurement settings, avoiding duplicate manual route events.

    function track(name: string, parameters: Record<string, string> = {}) {
      if (target["ga-disable-G-QNCNFY1QBB"]) return;
      gtag("event", name, {
        ...parameters, send_to: measurementId, page_location: pageLocation,
        language: document.documentElement.lang,
      });
    }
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
