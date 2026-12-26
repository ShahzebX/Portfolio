import Image from "next/image";
import type React from "react";
import { cn } from "@/lib/utils";
import { iconLibrary } from "@/resources/icons";

interface ProjectVisualFrameProps {
  src?: string | null;
  previousSrc?: string | null;
  alt: string;
  title: string;
  caption?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
  sizes?: string;
  frameVariant?: "card" | "standalone";
  technologies?: string[];
  hoverZoom?: boolean;
  children?: React.ReactNode;
}

const DIAGRAM_PATTERN =
  /(diagram|architecture|arch|swagger|openapi|schema|\.svg$)/i;

export function formatSlideCaption(src: string, projectTitle?: string): string {
  if (!src) return "Preview";
  const fileName = src.split("/").pop() || "";
  const stem = fileName.replace(/\.[^.]+$/, "");

  const knownLabels: Record<string, string> = {
    "events-catalog": "Events Catalog",
    "event-detail": "Event Detail & Reviews",
    "organizer-dashboard": "Organizer Studio",
    bookings: "My Bookings",
    notifications: "Live Notifications",
    "admin-audit-logs": "Admin Audit Logs",
    "architecture-diagram": "System Architecture",
    "pipeline-diagram": "Two-Stage SSL Pipeline",
    dashboard: "Contacts Dashboard",
    "search-filter": "Live Search Filter",
    "update-contact": "Update Contact",
    "multi-email-phone": "Labeled Emails & Phones",
    "sign-in": "Sign In",
    Dashboard: "Executive Dashboard",
    Cases: "Case Directory",
    AddCase: "Create Case",
    CaseSummary: "Case Summary",
    PrintableReport: "Printable Legal Report",
    UserManagement: "User Management",
    LoginPage: "Sign In",
    Trending: "Trending Catalog",
    "Search Results": "Search Results",
    MovieDetails: "Movie Details",
    YouMayAlsoLike: "Recommendations",
    "Slider Colour": "Before / After Comparison",
    Enhanced: "Enhanced Output",
  };

  const label =
    knownLabels[stem] ||
    stem
      .replace(/[-_]+/g, " ")
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/\b\w/g, (ch) => ch.toUpperCase());

  if (!projectTitle) return label;
  const shortTitle = projectTitle.split("—")[0]?.trim() || projectTitle;
  return `${shortTitle} · ${label}`;
}

export function ProjectVisualFrame({
  src,
  previousSrc,
  alt,
  title,
  caption,
  fit,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  frameVariant = "card",
  technologies = [],
  hoverZoom = false,
  children,
}: ProjectVisualFrameProps) {
  const cleanSrc = src?.trim() || "";
  const cleanPreviousSrc =
    previousSrc?.trim() && previousSrc.trim() !== cleanSrc
      ? previousSrc.trim()
      : "";

  const isDiagram = Boolean(cleanSrc && DIAGRAM_PATTERN.test(cleanSrc));
  const resolvedFit = fit ?? (isDiagram ? "contain" : "cover");

  const isPrevDiagram = Boolean(
    cleanPreviousSrc && DIAGRAM_PATTERN.test(cleanPreviousSrc),
  );
  const resolvedPrevFit = fit ?? (isPrevDiagram ? "contain" : "cover");

  const ServerStackIcon = iconLibrary["serverStack"];
  const contextLabel =
    caption || (cleanSrc ? formatSlideCaption(cleanSrc, title) : title);

  const isContainedUi = resolvedFit === "contain" && !isDiagram;

  return (
    <div
      className={cn(
        "w-full overflow-hidden bg-zinc-50 dark:bg-zinc-950",
        frameVariant === "standalone" &&
          "rounded-xl border border-zinc-200/90 dark:border-zinc-800",
      )}
    >
      {/* Subtle browser chrome with human-readable slide caption */}
      <div className="h-8 px-3 flex items-center gap-2 bg-zinc-100/95 dark:bg-zinc-900 border-b border-zinc-200/80 dark:border-zinc-800">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        </div>
        <div className="mx-auto px-2.5 py-0.5 rounded bg-white/80 dark:bg-zinc-950/70 border border-zinc-200/70 dark:border-zinc-800 text-[11px] text-zinc-600 dark:text-zinc-400 truncate max-w-[260px] sm:max-w-[340px]">
          {contextLabel}
        </div>
        <div className="w-8 shrink-0" aria-hidden="true" />
      </div>

      {/* 16:10 viewport */}
      <div
        className={cn(
          "relative w-full aspect-[16/10] overflow-hidden transition-colors duration-300",
          isContainedUi
            ? "bg-zinc-100 dark:bg-zinc-900"
            : "bg-zinc-50 dark:bg-zinc-950",
        )}
      >
        {cleanSrc ? (
          <>
            {cleanPreviousSrc && (
              <Image
                key={`prev-${cleanPreviousSrc}`}
                src={cleanPreviousSrc}
                alt=""
                aria-hidden="true"
                fill
                sizes={sizes}
                className={cn(
                  "pointer-events-none opacity-0 transition-opacity duration-500",
                  resolvedPrevFit === "contain"
                    ? isPrevDiagram
                      ? "object-contain p-3 sm:p-5"
                      : "object-contain p-2 sm:p-2.5"
                    : "object-cover object-top",
                )}
              />
            )}
            <Image
              key={`active-${cleanSrc}`}
              src={cleanSrc}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              className={cn(
                "transition-all duration-500",
                resolvedFit === "contain"
                  ? isDiagram
                    ? "object-contain p-3 sm:p-5"
                    : "object-contain p-2 sm:p-2.5"
                  : "object-cover object-top",
                resolvedFit === "cover" &&
                  hoverZoom &&
                  "group-hover:scale-[1.02]",
              )}
            />
          </>
        ) : (
          /* TODO: Drop project UI screenshots or architecture diagram into public/images/projects/ and reference in MDX frontmatter */
          <div
            data-visual-placeholder="todo"
            className="relative w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-zinc-50 dark:bg-zinc-950"
          >
            <div className="relative z-10 flex flex-col items-center gap-2.5 max-w-xs">
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/60 border border-brand-200/80 dark:border-brand-800/60 flex items-center justify-center text-brand-600 dark:text-brand-400">
                {ServerStackIcon && (
                  <ServerStackIcon className="w-5 h-5" aria-hidden="true" />
                )}
              </div>
              <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 line-clamp-1">
                {title}
              </span>
              {technologies.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                  {technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-[11px] text-zinc-600 dark:text-zinc-400"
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
