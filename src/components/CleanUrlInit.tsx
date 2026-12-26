"use client";

import { useEffect } from "react";

const TRACKING_PARAMS = [
  "fbclid",
  "gclid",
  "dclid",
  "gbraid",
  "wbraid",
  "msclkid",
  "ttclid",
  "twclid",
  "igshid",
  "igsh",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "mc_cid",
  "mc_eid",
];

/**
 * Strips social/ad tracking query parameters (such as Instagram's fbclid/utm_*)
 * from the address bar while preserving real app params (?plan=, ?service=) and #hash.
 */
export function CleanUrlInit() {
  useEffect(() => {
    const url = new URL(window.location.href);
    let changed = false;

    for (const key of TRACKING_PARAMS) {
      if (url.searchParams.has(key)) {
        url.searchParams.delete(key);
        changed = true;
      }
    }

    if (changed) {
      const search = url.searchParams.toString();
      const next = `${url.pathname}${search ? `?${search}` : ""}${url.hash}`;
      window.history.replaceState(null, "", next);
    }
  }, []);

  return null;
}
