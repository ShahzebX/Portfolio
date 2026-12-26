"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "introduction", label: "Introduction" },
  { id: "work-experience", label: "Work Experience" },
  { id: "education", label: "Education" },
  { id: "technical-skills", label: "Technical Skills" },
] as const;

export function AboutSectionNav() {
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);

  useEffect(() => {
    const elements = SECTIONS.map(({ id }) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );

        if (visible.length > 0 && visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: 0,
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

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
                  "flex items-center gap-3 py-0.5 text-sm transition-colors group",
                  isActive
                    ? "text-zinc-950 dark:text-white font-semibold"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 font-medium",
                )}
              >
                <span
                  className={cn(
                    "h-px transition-all duration-200",
                    isActive
                      ? "w-8 bg-brand-600 dark:bg-brand-400"
                      : "w-4 bg-zinc-300 dark:bg-zinc-700 group-hover:w-6 group-hover:bg-zinc-500 dark:group-hover:bg-zinc-500",
                  )}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
