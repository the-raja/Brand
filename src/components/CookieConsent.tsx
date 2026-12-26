"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "cincronates_cookie_consent";
const OPEN_EVENT = "cincronates:open-cookie-consent";

export type ConsentChoice = "accepted" | "rejected";

/**
 * Quiet, neutral cookie & tracking consent notice (DPDP Act 2023 / GDPR aligned).
 * Equal Accept and Reject buttons — non-essential trackers stay off until accepted.
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (saved !== "accepted" && saved !== "rejected") {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }

    const handleOpen = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_EVENT, handleOpen);
  }, []);

  function saveChoice(choice: ConsentChoice) {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
      window.dispatchEvent(
        new CustomEvent("cincronates:cookie-consent-change", { detail: choice })
      );
    } catch {
      // Ignore storage failures in strict private browsing modes
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie and privacy preferences"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-[440px] z-[60] rounded-[8px] border border-theme-on-dark/18 bg-theme-dark/96 p-5 text-theme-on-dark shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md"
    >
      <p className="text-[13.5px] font-semibold text-theme-on-dark">
        Your privacy preferences
      </p>
      <p className="mt-1.5 text-[12.5px] leading-[1.58] text-theme-on-dark/72">
        We only store essential preferences needed to run this site. No ad
        pixels or optional analytics load unless you click Accept.{" "}
        <Link
          href="/privacy#cookies"
          className="text-champagne underline underline-offset-2 hover:text-champagne-soft transition-colors duration-200"
        >
          Read privacy policy
        </Link>
        .
      </p>

      <div className="mt-4 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => saveChoice("accepted")}
          className="flex-1 cursor-pointer rounded-full bg-champagne px-4 py-2 text-[13px] font-semibold text-theme-dark hover:bg-champagne-soft transition-colors duration-200"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => saveChoice("rejected")}
          className="flex-1 cursor-pointer rounded-full border border-theme-on-dark/28 bg-transparent px-4 py-2 text-[13px] font-medium text-theme-on-dark hover:border-champagne hover:text-champagne transition-colors duration-200"
        >
          Reject
        </button>
      </div>
    </div>
  );
}

export function CookiePreferencesButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="cursor-pointer hover:text-theme-on-dark transition-colors duration-200"
    >
      Cookie preferences
    </button>
  );
}
