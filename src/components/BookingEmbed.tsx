"use client";

import { useEffect } from "react";
import Cal from "@calcom/embed-react";
import { initCalUi } from "./CalModalInit";
import { SITE_CONFIG } from "@/data/site";

export function BookingEmbed() {
  useEffect(() => {
    void initCalUi();
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto overflow-hidden rounded-xl border border-white/10 bg-theme-dark p-3 sm:p-5">
      <Cal
        namespace={SITE_CONFIG.calNamespace}
        calLink={SITE_CONFIG.calLink}
        style={{ width: "100%", height: "100%", overflow: "hidden" }}
        config={{ layout: "month_view", theme: "dark", name: "", email: "" }}
      />
    </div>
  );
}
