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

export function ContactForm({ className }: ContactFormProps) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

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
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const SendIcon = iconLibrary["arrowRight"];
  const CheckIcon = iconLibrary["check"];
  const AlertIcon = iconLibrary["alert"];

  const inputClasses =
    "px-3.5 py-2.5 rounded-lg text-sm bg-zinc-50 dark:bg-zinc-950/80 text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-colors";

  return (
    <div className={cn("w-full", className)}>
      <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-start">
        {/* Left Column: Heading & Direct Channels */}
        <div className="flex flex-col text-left">
          <h2
            id="contact-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white mb-3"
          >
            Get in Touch
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 max-w-md">
            Have a technical question, architecture discussion, or project
            inquiry? Send a message or reach out directly via email or LinkedIn.
          </p>

          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Direct channels
            </h3>
            <div className="flex flex-wrap gap-2">
              <CopyEmailButton email={person.email} />
              {social.map((item) => {
                const Icon = item.icon ? iconLibrary[item.icon] : null;
                if (!item.link) return null;
                return (
                  <Link
                    key={item.name}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 bg-white dark:bg-zinc-900/70 border border-zinc-200/90 dark:border-zinc-800 rounded-lg text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-950 dark:hover:text-white transition-colors text-sm font-medium"
                  >
                    {Icon && <Icon className="w-4 h-4" aria-hidden="true" />}
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Form Card */}
        <div className="bg-white dark:bg-zinc-900/70 p-6 sm:p-7 rounded-xl border border-zinc-200/90 dark:border-zinc-800">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
                  className={inputClasses}
                  placeholder="Alex Rivera"
                />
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
                  className={inputClasses}
                  placeholder="alex@example.com"
                />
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
                className={inputClasses}
                placeholder="Architecture discussion or project inquiry"
              />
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
                className={cn(inputClasses, "resize-none")}
                placeholder="Share a few details..."
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className={cn(
                "group inline-flex items-center justify-center gap-2 px-5 py-2.5 mt-1 rounded-lg text-sm font-medium transition-colors disabled:opacity-75",
                status === "success"
                  ? "bg-emerald-600 text-white"
                  : status === "error"
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : "bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white",
              )}
            >
              {status === "loading" ? (
                <>
                  <span className="w-4 h-4 border-2 border-current/25 border-t-current rounded-full animate-spin" />
                  Sending...
                </>
              ) : status === "success" ? (
                <>
                  {CheckIcon && <CheckIcon className="w-4 h-4" aria-hidden="true" />}
                  Message Sent
                </>
              ) : status === "error" ? (
                <>
                  {AlertIcon && <AlertIcon className="w-4 h-4" aria-hidden="true" />}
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
                  <CheckIcon className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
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
                  <AlertIcon className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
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
