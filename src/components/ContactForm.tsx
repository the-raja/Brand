"use client";

import { useEffect, useState, type FormEvent } from "react";

interface FormState {
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  interest?: string;
  message?: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  company: "",
  interest: "",
  message: "",
};

const INTEREST_OPTIONS = [
  "Growth Marketing",
  "Web & Digital Experiences",
  "AI & Business Automation",
  "Creative & Branding",
  "Data & Intelligence",
  "Agency / White-Label Partnership",
  "Connected Multi-Discipline Growth",
];

const SERVICE_PARAM_MAP: Record<string, string> = {
  "graphic-design": "Creative & Branding",
  "video-editing": "Creative & Branding",
  "website-development": "Web & Digital Experiences",
  automation: "AI & Business Automation",
  seo: "Growth Marketing",
  "digital-marketing": "Growth Marketing",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceSlug = params.get("service");
    if (serviceSlug && SERVICE_PARAM_MAP[serviceSlug]) {
      const matched = SERVICE_PARAM_MAP[serviceSlug];
      setForm((prev) => (prev.interest ? prev : { ...prev, interest: matched }));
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
          data.message || "We could not submit your enquiry. Please review your details and try again."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Thank you. Your enquiry has been received and we will respond within one business day."
      );
      setForm(INITIAL_STATE);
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
        className="border border-theme-dark bg-theme-dark text-theme-on-dark p-8 md:p-10"
      >
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-theme-on-dark/65">
          ENQUIRY RECEIVED
        </p>
        <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-[26px] md:text-[32px] font-bold tracking-[-0.02em] text-theme-on-dark">
          Thank you for reaching out.
        </h3>
        <p className="mt-4 text-[16px] leading-[1.65] text-theme-on-dark/80 max-w-[560px]">
          {serverMessage}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 inline-flex items-center justify-center bg-theme-on-dark text-theme-dark px-6 py-3 text-[14px] font-semibold rounded-[2px] hover:bg-theme-on-dark/90 transition-colors duration-200"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {status === "error" && serverMessage ? (
        <div
          role="alert"
          className="border border-theme-ink bg-theme-ink/5 p-5 text-[14px] text-theme-ink"
        >
          <p className="font-semibold">Unable to submit enquiry</p>
          <p className="mt-1 text-theme-ink/80">{serverMessage}</p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-theme-ink/70"
          >
            Full Name *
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
            className="mt-2.5 w-full border-b border-theme-ink/25 bg-transparent py-3 text-[16px] text-theme-ink placeholder:text-theme-ink/35 focus:border-theme-dark focus:outline-none transition-colors duration-200"
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-2 text-[13px] font-medium text-theme-ink">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-theme-ink/70"
          >
            Business Email *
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
            className="mt-2.5 w-full border-b border-theme-ink/25 bg-transparent py-3 text-[16px] text-theme-ink placeholder:text-theme-ink/35 focus:border-theme-dark focus:outline-none transition-colors duration-200"
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-2 text-[13px] font-medium text-theme-ink">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label
            htmlFor="contact-company"
            className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-theme-ink/70"
          >
            Company / Organization
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Company name (optional)"
            className="mt-2.5 w-full border-b border-theme-ink/25 bg-transparent py-3 text-[16px] text-theme-ink placeholder:text-theme-ink/35 focus:border-theme-dark focus:outline-none transition-colors duration-200"
          />
        </div>

        <div>
          <label
            htmlFor="contact-interest"
            className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-theme-ink/70"
          >
            Primary Focus *
          </label>
          <select
            id="contact-interest"
            name="interest"
            required
            value={form.interest}
            onChange={(e) => {
              setForm({ ...form, interest: e.target.value });
              if (errors.interest) setErrors({ ...errors, interest: undefined });
            }}
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={errors.interest ? "contact-interest-error" : undefined}
            className="mt-2.5 w-full border-b border-theme-ink/25 bg-theme-light py-3 text-[16px] text-theme-ink focus:border-theme-dark focus:outline-none transition-colors duration-200"
          >
            <option value="">Select an area</option>
            {INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.interest ? (
            <p id="contact-interest-error" className="mt-2 text-[13px] font-medium text-theme-ink">
              {errors.interest}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-theme-ink/70"
        >
          Project or Business Overview *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={(e) => {
            setForm({ ...form, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="Tell us where your business is today, what is slowing things down, and what you would like to improve."
          className="mt-2.5 w-full border-b border-theme-ink/25 bg-transparent py-3 text-[16px] text-theme-ink placeholder:text-theme-ink/35 focus:border-theme-dark focus:outline-none transition-colors duration-200 resize-y"
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-2 text-[13px] font-medium text-theme-ink">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center bg-theme-dark text-theme-on-dark px-8 py-4 text-[15px] font-semibold tracking-[-0.01em] rounded-[2px] hover:bg-theme-dark-accent disabled:opacity-60 transition-colors duration-200 cursor-pointer"
        >
          {status === "submitting" ? "Sending enquiry..." : "Send enquiry →"}
        </button>

        <p className="text-[13px] text-theme-ink/60">
          Direct response within one business day.
        </p>
      </div>
    </form>
  );
}
