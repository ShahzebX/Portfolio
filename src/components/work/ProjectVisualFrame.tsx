import Image from "next/image";
import type React from "react";
import { cn } from "@/lib/utils";
import { iconLibrary } from "@/resources/icons";

interface ProjectVisualFrameProps {
  src?: string | null;
  alt: string;
  title: string;
  fit?: "cover" | "contain";
  priority?: boolean;
  sizes?: string;
  frameVariant?: "card" | "standalone";
  technologies?: string[];
  hoverZoom?: boolean;
  children?: React.ReactNode;
}

export function ProjectVisualFrame({
  src,
  alt,
  title,
  fit,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  frameVariant = "card",
  technologies = [],
  hoverZoom = false,
  children,
}: ProjectVisualFrameProps) {
  const cleanSrc = src?.trim() || "";
  const resolvedFit =
    fit ??
    (cleanSrc &&
    /(diagram|architecture|arch|swagger|openapi|schema|\.svg$)/i.test(cleanSrc)
      ? "contain"
      : "cover");

  const ServerStackIcon = iconLibrary["serverStack"];
  const contextLabel = !cleanSrc
    ? "architecture-preview"
    : resolvedFit === "contain"
      ? "system-architecture"
      : "application-preview";

  return (
    <div
      className={cn(
        "w-full overflow-hidden bg-zinc-50 dark:bg-zinc-950",
        frameVariant === "standalone" &&
          "rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm",
      )}
    >
      {/* Subtle browser chrome */}
      <div className="h-7 px-3 flex items-center gap-2 bg-zinc-100/95 dark:bg-zinc-800/90 border-b border-zinc-200/80 dark:border-zinc-700/80">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-600" />
          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-600" />
          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-600" />
        </div>
        <div className="mx-auto px-2.5 py-0.5 rounded bg-white/80 dark:bg-zinc-900/70 border border-zinc-200/60 dark:border-zinc-700/50 text-[10px] font-mono text-zinc-400 dark:text-zinc-500 truncate max-w-[220px]">
          {contextLabel}
        </div>
        <div className="w-8 shrink-0" aria-hidden="true" />
      </div>

      {/* 16:10 viewport */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-zinc-50 dark:bg-zinc-950">
        {cleanSrc ? (
          <Image
            src={cleanSrc}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={cn(
              resolvedFit === "contain"
                ? "object-contain p-3 sm:p-5"
                : "object-cover object-top",
              resolvedFit === "cover" &&
                hoverZoom &&
                "transition-transform duration-500 group-hover:scale-[1.02]",
            )}
          />
        ) : (
          /* TODO: Drop project UI screenshots or architecture diagram into public/images/projects/ and reference in MDX frontmatter */
          <div
            data-visual-placeholder="todo"
            className="relative w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-zinc-50 via-white to-zinc-100/80 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950"
          >
            <div
              className="absolute inset-0 opacity-40 dark:opacity-25 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(20, 184, 166, 0.25) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col items-center gap-2.5 max-w-xs">
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/60 border border-brand-200/80 dark:border-brand-800/60 flex items-center justify-center text-brand-600 dark:text-brand-400 shadow-xs">
                {ServerStackIcon && (
                  <ServerStackIcon className="w-5 h-5" aria-hidden="true" />
                )}
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-brand-700 dark:text-brand-400">
                  Architecture &amp; UI Preview
                </span>
                <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 line-clamp-1">
                  {title}
                </span>
              </div>
              {technologies.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                  {technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800 text-[10px] font-mono text-zinc-600 dark:text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
