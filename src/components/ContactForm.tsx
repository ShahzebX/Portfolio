"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { cn } from "@/lib/utils";
import { person, social } from "@/resources";
import { iconLibrary } from "@/resources/icons";

interface ContactFormProps {
  className?: string;
}

type FieldName = "name" | "email" | "subject" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ className }: ContactFormProps) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const validateFields = (data: typeof formData): FieldErrors => {
    const errors: FieldErrors = {};
    if (!data.name.trim()) {
      errors.name = "Please enter your name.";
    }
    if (!data.email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!data.subject.trim()) {
      errors.subject = "Please add a short subject.";
    }
    if (!data.message.trim()) {
      errors.message = "Please enter a message.";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const errors = validateFields(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      const firstInvalid = Object.keys(errors)[0];
      if (firstInvalid) {
        document.getElementById(firstInvalid)?.focus();
      }
      return;
    }

    setFieldErrors({});
    setStatus("loading");
    setFeedbackMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        throw new Error(
          payload.error ||
            "Could not deliver your message right now. Please try again or email directly.",
        );
      }

      setStatus("success");
      setFeedbackMessage(
        "Message received — thank you for reaching out. I'll reply soon.",
      );
      setFormData({ name: "", email: "", subject: "", message: "" });

      timeoutRef.current = setTimeout(() => {
        setStatus("idle");
      }, 6000);
    } catch (error) {
      setStatus("error");
      setFeedbackMessage(
        error instanceof Error
          ? error.message
          : "Could not deliver your message right now.",
      );
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (fieldErrors[name as FieldName]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name as FieldName];
        return next;
      });
    }
  };

  const SendIcon = iconLibrary["arrowRight"];
  const CheckIcon = iconLibrary["check"];
  const AlertIcon = iconLibrary["alert"];

  const nonEmailSocials = social.filter(
    (item) => item.link && !item.link.startsWith("mailto:"),
  );

  const getInputClasses = (hasError: boolean) =>
    cn(
      "px-3.5 py-2.5 min-h-[44px] rounded-lg text-sm bg-zinc-50 dark:bg-zinc-950/80 text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 border transition-colors focus:outline-none focus-visible:ring-2",
      hasError
        ? "border-red-500 dark:border-red-500 focus-visible:ring-red-500/40 focus-visible:border-red-500"
        : "border-zinc-200 dark:border-zinc-800 focus-visible:ring-brand-500/50 focus-visible:border-brand-500",
    );

  return (
    <div className={cn("w-full", className)}>
      <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-start">
        {/* Left Column: Heading & Direct Channels */}
        <div className="flex flex-col text-left">
          <h2
            id="contact-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white mb-3 text-balance"
          >
            Get in Touch
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 max-w-md text-pretty">
            Have a technical question, architecture discussion, or project
            inquiry? Send a message or reach out directly via email or LinkedIn.
          </p>

          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
              Direct channels
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <CopyEmailButton email={person.email} />
              {nonEmailSocials.map((item) => {
                const Icon = item.icon ? iconLibrary[item.icon] : null;
                if (!item.link) return null;
                return (
                  <Link
                    key={item.name}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2 bg-white dark:bg-zinc-900/70 border border-zinc-200/90 dark:border-zinc-800 rounded-lg text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-950 dark:hover:text-white transition-colors text-sm font-medium"
                  >
                    {Icon && <Icon className="w-4 h-4" aria-hidden="true" />}
                    {item.name}
                  </Link>
                );
              })}
            </div>
            <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
              <a
                href={`mailto:${person.email}`}
                className="hover:text-brand-700 dark:hover:text-brand-400 underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700 transition-colors"
              >
                {person.email}
              </a>
            </p>
          </div>
        </div>

        {/* Right Column: Form Card */}
        <div className="bg-white dark:bg-zinc-900/70 p-6 sm:p-7 rounded-xl border border-zinc-200/90 dark:border-zinc-800">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="name"
                  className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  maxLength={100}
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "name-error" : undefined}
                  className={getInputClasses(Boolean(fieldErrors.name))}
                  placeholder="Your name"
                />
                {fieldErrors.name && (
                  <p
                    id="name-error"
                    role="alert"
                    className="text-xs text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.name}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  maxLength={254}
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={
                    fieldErrors.email ? "email-error" : undefined
                  }
                  className={getInputClasses(Boolean(fieldErrors.email))}
                  placeholder="you@company.com"
                />
                {fieldErrors.email && (
                  <p
                    id="email-error"
                    role="alert"
                    className="text-xs text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="subject"
                className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                maxLength={200}
                value={formData.subject}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.subject)}
                aria-describedby={
                  fieldErrors.subject ? "subject-error" : undefined
                }
                className={getInputClasses(Boolean(fieldErrors.subject))}
                placeholder="Architecture discussion or project inquiry"
              />
              {fieldErrors.subject && (
                <p
                  id="subject-error"
                  role="alert"
                  className="text-xs text-red-600 dark:text-red-400"
                >
                  {fieldErrors.subject}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="message"
                className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                maxLength={5000}
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={
                  fieldErrors.message ? "message-error" : undefined
                }
                className={cn(
                  getInputClasses(Boolean(fieldErrors.message)),
                  "resize-y min-h-[112px]",
                )}
                placeholder="Share a few details..."
              />
              {fieldErrors.message && (
                <p
                  id="message-error"
                  role="alert"
                  className="text-xs text-red-600 dark:text-red-400"
                >
                  {fieldErrors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className={cn(
                "group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 mt-1 rounded-lg text-sm font-medium transition-colors disabled:opacity-75",
                status === "success"
                  ? "bg-emerald-600 text-white"
                  : status === "error"
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : "bg-brand-600 hover:bg-brand-700 dark:bg-brand-600 dark:hover:bg-brand-500 text-white font-semibold",
              )}
            >
              {status === "loading" ? (
                <>
                  <span className="w-4 h-4 border-2 border-current/25 border-t-current rounded-full animate-spin" />
                  Sending...
                </>
              ) : status === "success" ? (
                <>
                  {CheckIcon && (
                    <CheckIcon className="w-4 h-4" aria-hidden="true" />
                  )}
                  Message Sent
                </>
              ) : status === "error" ? (
                <>
                  {AlertIcon && (
                    <AlertIcon className="w-4 h-4" aria-hidden="true" />
                  )}
                  Retry Sending
                </>
              ) : (
                <>
                  Send Message
                  {SendIcon && (
                    <SendIcon
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </button>

            {/* Actionable Inline Status & Recovery Banner */}
            {status === "success" && feedbackMessage && (
              <output
                aria-live="polite"
                className="flex items-start gap-2.5 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-800 dark:text-emerald-300"
              >
                {CheckIcon && (
                  <CheckIcon
                    className="w-4 h-4 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <span>{feedbackMessage}</span>
              </output>
            )}

            {status === "error" && feedbackMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs text-red-800 dark:text-red-300"
              >
                {AlertIcon && (
                  <AlertIcon
                    className="w-4 h-4 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <div className="flex flex-col gap-1">
                  <span>{feedbackMessage}</span>
                  <span>
                    You can also email{" "}
                    <a
                      href={`mailto:${person.email}`}
                      className="font-semibold underline underline-offset-2 hover:text-red-950 dark:hover:text-red-100"
                    >
                      {person.email}
                    </a>{" "}
                    directly.
                  </span>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
