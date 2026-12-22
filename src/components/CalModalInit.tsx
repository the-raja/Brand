"use client";

import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import { SITE_CONFIG } from "@/data/site";

/**
 * Initializes the Cal.com embed API and configures the dark Obsidian + Champagne UI.
 */
export async function initCalUi() {
  const cal = await getCalApi({ namespace: SITE_CONFIG.calNamespace });
  const champagne =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--color-champagne")
      .trim() || "#C5A77D";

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

export function CalModalInit() {
  useEffect(() => {
    void initCalUi();
  }, []);

  return null;
}
