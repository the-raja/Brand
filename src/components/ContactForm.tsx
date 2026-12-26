"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, X } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  interest?: string;
  message?: string;
  consent?: string;
}

interface SelectedPlan {
  slug: string;
  label: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  company: "",
  interest: "",
  message: "",
  consent: false,
};

const INTEREST_OPTIONS = [
  { value: "Growth Marketing", label: "Growth marketing" },
  { value: "Web & Digital Experiences", label: "Web & digital experiences" },
  { value: "AI & Business Automation", label: "AI & business automation" },
  { value: "Creative & Branding", label: "Creative & branding" },
  { value: "Data & Intelligence", label: "Data & intelligence" },
  {
    value: "Agency / White-Label Partnership",
    label: "Agency / white-label partnership",
  },
  {
    value: "Connected Multi-Discipline Growth",
    label: "Connected multi-discipline growth",
  },
] as const;

const SERVICE_PARAM_MAP: Record<string, string> = {
  "graphic-design": "Creative & Branding",
  "video-editing": "Creative & Branding",
  "website-development": "Web & Digital Experiences",
  automation: "AI & Business Automation",
  seo: "Growth Marketing",
  "digital-marketing": "Growth Marketing",
};

const PLAN_PARAM_MAP: Record<
  string,
  { label: string; defaultInterest: string }
> = {
  starter: {
    label: "Starter",
    defaultInterest: "Growth Marketing",
  },
  growth: {
    label: "Growth",
    defaultInterest: "Connected Multi-Discipline Growth",
  },
  partner: {
    label: "Partner",
    defaultInterest: "Agency / White-Label Partnership",
  },
  personal: {
    label: "Personal",
    defaultInterest: "Web & Digital Experiences",
  },
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceSlug = params.get("service")?.toLowerCase().trim() ?? "";
    const planSlug = params.get("plan")?.toLowerCase().trim() ?? "";

    const matchedService = SERVICE_PARAM_MAP[serviceSlug];
    const matchedPlan = PLAN_PARAM_MAP[planSlug];

    if (matchedPlan) {
      setSelectedPlan({ slug: planSlug, label: matchedPlan.label });
    }

    const prefilledInterest = matchedService || matchedPlan?.defaultInterest;
    if (prefilledInterest) {
      setForm((prev) =>
        prev.interest ? prev : { ...prev, interest: prefilledInterest }
      );
    }
  }, []);

  function validate(values: FormState): FormErrors {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid business email address.";
    }
    if (!values.interest) {
      nextErrors.interest = "Please select what you would like to discuss.";
    }
    if (!values.message.trim() || values.message.trim().length < 15) {
      nextErrors.message =
        "Please share a brief overview of your business and goals (at least 15 characters).";
    }
    if (!values.consent) {
      nextErrors.consent =
        "Please confirm consent so we may respond to your enquiry.";
    }
    return nextErrors;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FormErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setStatus("error");
        setServerMessage(
          data.message ||
            "We could not submit your enquiry. Please review your details and try again."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Thank you. Your enquiry has been received and we will respond within one business day."
      );
      setForm(INITIAL_STATE);
      setSelectedPlan(null);
    } catch {
      setStatus("error");
      setServerMessage(
        "A connection error occurred while sending your message. Please try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[8px] border border-theme-on-dark/12 bg-theme-dark p-8 sm:p-10 text-theme-on-dark"
      >
        <div className="flex items-center gap-2.5">
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-champagne"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p className="text-[13px] font-medium text-champagne-soft">
            Enquiry received
          </p>
        </div>
        <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] leading-[1.15] text-theme-on-dark">
          Thank you for reaching out.
        </h3>
        <p className="mt-3.5 text-[15.5px] leading-[1.65] text-theme-on-dark/78 max-w-[52ch]">
          {serverMessage}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 inline-flex cursor-pointer items-center justify-center rounded-full bg-champagne px-7 py-3.5 text-[14.5px] font-semibold tracking-[-0.01em] text-theme-dark transition-colors duration-200 hover:bg-champagne-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputBaseClass =
    "mt-2 w-full border-b bg-transparent py-3 text-[15.5px] text-theme-ink placeholder:text-theme-ink/38 transition-colors duration-200 hover:border-champagne/80 focus:border-theme-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne focus-visible:rounded-[2px]";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {selectedPlan ? (
        <div className="flex items-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-bronze/25 bg-theme-light-card px-3.5 py-1.5 text-[13px] text-theme-ink/82">
            <span>
              Selected plan:{" "}
              <span className="font-semibold text-theme-ink">
                {selectedPlan.label}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setSelectedPlan(null)}
              aria-label={`Remove ${selectedPlan.label} plan selection`}
              className="inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full text-theme-ink/55 transition-colors duration-150 hover:text-theme-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      {status === "error" && serverMessage ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-[8px] border border-theme-error/30 bg-theme-error/5 p-4 sm:p-5 text-[14px] text-theme-error"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">Unable to submit enquiry</p>
            <p className="mt-1 text-theme-error/90">{serverMessage}</p>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[13.5px] font-medium text-theme-ink/82"
          >
            Full name{" "}
            <span className="text-bronze" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your name"
            className={`${inputBaseClass} ${
              errors.name
                ? "border-theme-error focus:border-theme-error"
                : "border-theme-ink/22"
            }`}
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              className="mt-2 flex items-start gap-1.5 text-[13px] font-medium text-theme-error"
            >
              <AlertCircle
                className="mt-[2px] h-3.5 w-3.5 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{errors.name}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[13.5px] font-medium text-theme-ink/82"
          >
            Business email{" "}
            <span className="text-bronze" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="name@company.com"
            className={`${inputBaseClass} ${
              errors.email
                ? "border-theme-error focus:border-theme-error"
                : "border-theme-ink/22"
            }`}
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              className="mt-2 flex items-start gap-1.5 text-[13px] font-medium text-theme-error"
            >
              <AlertCircle
                className="mt-[2px] h-3.5 w-3.5 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{errors.email}</span>
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-company"
          className="block text-[13.5px] font-medium text-theme-ink/82"
        >
          Company or organization{" "}
          <span className="font-normal text-theme-ink/48">(optional)</span>
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          placeholder="Your company name"
          className={`${inputBaseClass} border-theme-ink/22`}
        />
      </div>

      <div>
        <p
          id="contact-interest-label"
          className="block text-[13.5px] font-medium text-theme-ink/82"
        >
          What are you looking to improve?{" "}
          <span className="text-bronze" aria-hidden="true">
            *
          </span>
        </p>
        <div
          role="radiogroup"
          aria-labelledby="contact-interest-label"
          aria-describedby={
            errors.interest ? "contact-interest-error" : undefined
          }
          className="mt-3 flex flex-wrap gap-2"
        >
          {INTEREST_OPTIONS.map((option) => {
            const isSelected = form.interest === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  setForm({ ...form, interest: option.value });
                  if (errors.interest) {
                    setErrors({ ...errors, interest: undefined });
                  }
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-[13.5px] font-medium tracking-[-0.005em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne ${
                  isSelected
                    ? "border-theme-dark bg-theme-dark text-theme-on-dark"
                    : "border-theme-ink/16 bg-theme-light-card/75 text-theme-ink/80 hover:border-bronze/55 hover:text-theme-ink"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        {errors.interest ? (
          <p
            id="contact-interest-error"
            className="mt-2.5 flex items-start gap-1.5 text-[13px] font-medium text-theme-error"
          >
            <AlertCircle
              className="mt-[2px] h-3.5 w-3.5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{errors.interest}</span>
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[13.5px] font-medium text-theme-ink/82"
        >
          Project overview{" "}
          <span className="text-bronze" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => {
            setForm({ ...form, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="Tell us where your business is today, what is slowing things down, and what you would like to improve."
          className={`${inputBaseClass} min-h-[120px] resize-y leading-[1.6] ${
            errors.message
              ? "border-theme-error focus:border-theme-error"
              : "border-theme-ink/22"
          }`}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            className="mt-2 flex items-start gap-1.5 text-[13px] font-medium text-theme-error"
          >
            <AlertCircle
              className="mt-[2px] h-3.5 w-3.5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{errors.message}</span>
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-consent"
          className="flex items-start gap-3 cursor-pointer text-[13.5px] leading-[1.55] text-theme-ink/75"
        >
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={form.consent}
            onChange={(e) => {
              setForm({ ...form, consent: e.target.checked });
              if (errors.consent) setErrors({ ...errors, consent: undefined });
            }}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "contact-consent-error" : undefined}
            className="mt-[3px] h-4 w-4 shrink-0 cursor-pointer accent-obsidian rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
          />
          <span>
            I agree to Cincronates collecting and using my submitted details
            solely to respond to this enquiry, as described in the{" "}
            <Link
              href="/privacy"
              className="text-theme-ink underline underline-offset-2 decoration-theme-ink/35 hover:text-bronze hover:decoration-bronze transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent ? (
          <p
            id="contact-consent-error"
            className="mt-2 flex items-start gap-1.5 text-[13px] font-medium text-theme-error"
          >
            <AlertCircle
              className="mt-[2px] h-3.5 w-3.5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{errors.consent}</span>
          </p>
        ) : null}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-theme-dark px-8 py-3.5 text-[15px] font-semibold tracking-[-0.01em] text-theme-on-dark transition-colors duration-200 hover:bg-theme-dark-accent disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
        >
          {status === "submitting" ? (
            <>
              <Loader2
                className="h-4 w-4 animate-spin"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Sending enquiry</span>
            </>
          ) : (
            <>
              <span>Send enquiry</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.9}
                aria-hidden="true"
              />
            </>
          )}
        </button>

        <p className="text-[13px] text-theme-ink/58">
          Direct response within one business day.
        </p>
      </div>
    </form>
  );
}
