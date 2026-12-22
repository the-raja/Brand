"use client";

import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import { SITE_CONFIG } from "@/data/site";

let calPromise: ReturnType<typeof getCalApi> | null = null;

/**
 * Initializes and caches the Cal.com embed API with the Obsidian + Champagne UI.
 */
export async function initCalUi() {
  if (!calPromise) {
    calPromise = getCalApi({ namespace: SITE_CONFIG.calNamespace });
  }
  const cal = await calPromise;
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

  return cal;
}

/**
 * Pre-warms Cal.com's embed script during browser idle time so /contact loads faster.
 */
export function CalModalInit() {
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => void initCalUi(), {
        timeout: 1500,
      });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => void initCalUi(), 800);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
