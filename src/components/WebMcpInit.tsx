"use client";

import { useEffect } from "react";
import { FAQ_ITEMS } from "@/data/faq";
import { PRICING_PLANS } from "@/data/site";

interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool?: (tool: ModelContextTool) => void;
  };
}

/**
 * Registers read-only WebMCP tools when the browser exposes navigator.modelContext.
 * Safe no-op in standard browsers.
 */
export function WebMcpInit() {
  useEffect(() => {
    const nav = navigator as NavigatorWithModelContext;
    if (!nav.modelContext?.registerTool) return;

    try {
      nav.modelContext.registerTool({
        name: "navigateToSection",
        description: "Scroll to a primary section on the homepage.",
        inputSchema: {
          type: "object",
          properties: {
            sectionId: {
              type: "string",
              enum: [
                "why-work-with-us",
                "capabilities",
                "pricing",
                "how-we-work",
                "faq",
              ],
            },
          },
          required: ["sectionId"],
        },
        execute: ({ sectionId }) => {
          const el =
            typeof sectionId === "string"
              ? document.getElementById(sectionId)
              : null;
          if (!el) return { ok: false, error: "Section not found" };
          el.scrollIntoView({ behavior: "smooth" });
          return { ok: true, sectionId };
        },
      });

      nav.modelContext.registerTool({
        name: "searchFAQ",
        description: "Search frequently asked questions and answers.",
        inputSchema: {
          type: "object",
          properties: {
            query: { type: "string", description: "Keywords to search." },
          },
          required: ["query"],
        },
        execute: ({ query }) => {
          const q = typeof query === "string" ? query.toLowerCase().trim() : "";
          const matches = FAQ_ITEMS.filter(
            (item) =>
              item.question.toLowerCase().includes(q) ||
              item.answer.toLowerCase().includes(q)
          );
          return { count: matches.length, results: matches };
        },
      });

      nav.modelContext.registerTool({
        name: "getPricingPlans",
        description: "Return monthly plans, prices, and included features.",
        inputSchema: { type: "object", properties: {} },
        execute: () => ({ plans: PRICING_PLANS }),
      });
    } catch {
      // Silently ignore unsupported browser implementations
    }
  }, []);

  return null;
}
