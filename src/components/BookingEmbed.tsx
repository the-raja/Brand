"use client";

import { useEffect, useState } from "react";
import Cal from "@calcom/embed-react";
import { initCalUi } from "./CalModalInit";
import { SITE_CONFIG } from "@/data/site";

export function BookingEmbed() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let active = true;
    const fallbackTimer = window.setTimeout(() => {
      if (active) setIsReady(true);
    }, 3500);

    void initCalUi().then((cal) => {
      if (!active) return;
      cal("on", {
        action: "linkReady",
        callback: () => {
          if (active) setIsReady(true);
        },
      });
    });

    return () => {
      active = false;
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div className="relative w-full max-w-6xl mx-auto min-h-[600px] overflow-hidden rounded-xl border border-white/10 bg-theme-dark p-3 sm:p-5">
      {/* Instant Obsidian & Champagne 3-column skeleton while Cal.com iframe hydrates */}
      {!isReady && (
        <div
          aria-hidden="true"
          className="absolute inset-3 sm:inset-5 z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-lg bg-theme-dark p-4 sm:p-6 animate-pulse"
        >
          <div className="lg:col-span-3 space-y-4 border-b lg:border-b-0 lg:border-r border-theme-on-dark/10 pb-5 lg:pb-0 lg:pr-5">
            <div className="h-9 w-9 rounded-full bg-theme-dark-card" />
            <div className="h-3 w-24 rounded bg-theme-dark-card" />
            <div className="h-5 w-40 rounded bg-theme-dark-card" />
            <div className="space-y-2 pt-2">
              <div className="h-3 w-28 rounded bg-theme-dark-card" />
              <div className="h-3 w-24 rounded bg-theme-dark-card" />
              <div className="h-3 w-32 rounded bg-theme-dark-card" />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="h-4 w-32 rounded bg-theme-dark-card" />
              <div className="h-4 w-14 rounded bg-theme-dark-card" />
            </div>
            <div className="grid grid-cols-7 gap-2 pt-2">
              {Array.from({ length: 35 }).map((_, i) => (
                <div
                  key={i}
                  className="h-9 rounded bg-theme-dark-card/85"
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-2.5 border-t lg:border-t-0 lg:border-l border-theme-on-dark/10 pt-5 lg:pt-0 lg:pl-5">
            <div className="h-4 w-24 rounded bg-theme-dark-card mb-3" />
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="h-10 w-full rounded border border-theme-on-dark/10 bg-theme-dark-card/70"
              />
            ))}
          </div>
        </div>
      )}

      <div
        className={`transition-opacity duration-300 ${
          isReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <Cal
          namespace={SITE_CONFIG.calNamespace}
          calLink={SITE_CONFIG.calLink}
          style={{ width: "100%", height: "100%", overflow: "hidden" }}
          config={{
            layout: "month_view",
            theme: "dark",
            name: "",
            email: "",
          }}
        />
      </div>
    </div>
  );
}
