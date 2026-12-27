"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { iconLibrary } from "@/resources/icons";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const CopyIcon = iconLibrary["copy"];
  const CheckIcon = iconLibrary["check"];

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2 bg-white dark:bg-zinc-900/70 border border-zinc-200/90 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/80 rounded-lg transition-colors text-sm font-medium text-zinc-800 dark:text-zinc-200",
        copied &&
          "border-brand-500/60 dark:border-brand-500/60 text-brand-700 dark:text-brand-400",
        className,
      )}
      aria-live="polite"
      aria-label={copied ? `Copied ${email}` : `Copy email address ${email}`}
    >
      {copied
        ? CheckIcon && <CheckIcon className="w-4 h-4" aria-hidden="true" />
        : CopyIcon && <CopyIcon className="w-4 h-4" aria-hidden="true" />}
      <span>{copied ? "Email Copied" : "Copy Email"}</span>
    </button>
  );
}
