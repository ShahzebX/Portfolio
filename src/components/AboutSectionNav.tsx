"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "introduction", label: "Introduction" },
  { id: "work-experience", label: "Work Experience" },
  { id: "education", label: "Education" },
  { id: "technical-skills", label: "Technical Skills" },
] as const;

interface AboutSectionNavProps {
  variant?: "sidebar" | "mobile";
}

export function AboutSectionNav({ variant = "sidebar" }: AboutSectionNavProps) {
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);

  useEffect(() => {
    const updateActive = () => {
      const scrollBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 24;

      if (scrollBottom) {
        setActiveId(SECTIONS[SECTIONS.length - 1].id);
        return;
      }

      const threshold = 150;
      let current: string = SECTIONS[0].id;

      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }

      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    window.addEventListener("hashchange", updateActive);

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      window.removeEventListener("hashchange", updateActive);
    };
  }, []);

  if (variant === "mobile") {
    return (
      <nav
        className="lg:hidden -mx-4 px-4 overflow-x-auto pb-1"
        aria-label="About page sections"
      >
        <ul className="flex items-center gap-2 w-max">
          {SECTIONS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "inline-flex items-center min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap",
                    isActive
                      ? "bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 border-zinc-950 dark:border-zinc-100"
                      : "bg-white dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-300 border-zinc-200/90 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700",
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav className="hidden lg:block" aria-label="About page sections">
      <ul className="flex flex-col gap-2.5">
        {SECTIONS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "flex items-center gap-3 py-1 text-sm transition-colors group",
                  isActive
                    ? "text-zinc-950 dark:text-white font-semibold"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 font-medium",
                )}
              >
                {/* Fixed-width track prevents horizontal label shift on hover/active */}
                <span
                  className="relative block w-8 h-px shrink-0 overflow-hidden"
                  aria-hidden="true"
                >
                  <span
                    className={cn(
                      "block w-full h-full origin-left transition-transform duration-200",
                      isActive
                        ? "scale-x-100 bg-brand-600 dark:bg-brand-400"
                        : "scale-x-50 bg-zinc-300 dark:bg-zinc-700 group-hover:scale-x-75 group-hover:bg-zinc-500 dark:group-hover:bg-zinc-400",
                    )}
                  />
                </span>
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
