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
 * Pre-warms Cal.com's embed script and booking assets immediately on mount
 * so /contact renders the calendar without delay.
 */
export function CalModalInit() {
  useEffect(() => {
    void initCalUi().then((cal) => {
      cal("preload", {
        calLink: SITE_CONFIG.calLink,
        type: "modal",
      });
    });
  }, []);

  return null;
}
