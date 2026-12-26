"use client";

import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import { SITE_CONFIG } from "@/data/site";

let calPromise: ReturnType<typeof getCalApi> | null = null;
let uiInitialized = false;

/**
 * Initializes and caches the Cal.com embed API with the Obsidian + Champagne UI.
 */
export async function initCalUi() {
  if (!calPromise) {
    calPromise = getCalApi({ namespace: SITE_CONFIG.calNamespace });
  }
  const cal = await calPromise;
  if (!uiInitialized) {
    uiInitialized = true;
    const champagne =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--color-champagne")
        .trim() || "#B9A98A";

    cal("ui", {
      theme: "dark",
      layout: "month_view",
      hideEventTypeDetails: false,
      styles: {
        branding: {
          brandColor: champagne,
        },
      },
      cssVarsPerTheme: {
        dark: {
          "cal-brand": champagne,
        },
        light: {
          "cal-brand": champagne,
        },
      },
    });
  }

  return cal;
}

/**
 * Pre-warms Cal.com immediately on /contact, and defers loading on other
 * routes until browser idle so the homepage critical path stays fast.
 */
export function CalModalInit() {
  useEffect(() => {
    const isContactPage = window.location.pathname.startsWith("/contact");
    let cancelled = false;

    const preload = () => {
      if (cancelled) return;
      void initCalUi().then((cal) => {
        if (cancelled) return;
        cal("preload", {
          calLink: SITE_CONFIG.calLink,
          type: "modal",
        });
      });
    };

    if (isContactPage) {
      preload();
      return () => {
        cancelled = true;
      };
    }

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (idleWindow.requestIdleCallback) {
      const id = idleWindow.requestIdleCallback(preload, { timeout: 3500 });
      return () => {
        cancelled = true;
        idleWindow.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(preload, 2500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
