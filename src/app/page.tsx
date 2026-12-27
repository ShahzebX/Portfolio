import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { ContactForm, Hero } from "@/components";
import { Posts } from "@/components/blog/Posts";
import { Projects } from "@/components/work/Projects";
import { about, home, routes } from "@/resources";
import { iconLibrary } from "@/resources/icons";

export const metadata: Metadata = {
  title: home.title,
  description: home.description,
};

const CORE_HIGHLIGHTS = new Set([
  "Node.js",
  "Express.js",
  "Java",
  "Spring Boot",
  "PostgreSQL",
  "Redis",
  "Prisma",
  "React",
  "TypeScript",
  "Docker",
  "Git",
  "SQL",
]);

export default function Home() {
  const ArrowRightIcon = iconLibrary["arrowRight"];

  return (
    <div className="w-full flex flex-col pb-12">
      <Hero />

      {/* Selected Projects — 1 Flagship Spotlight + 2 Core Systems */}
      <section
        aria-labelledby="projects-heading"
        className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-zinc-200/80 dark:border-zinc-800/80"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1.5">
            <h2
              id="projects-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance"
            >
              Selected Projects
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 text-pretty">
              Three production-structured backend &amp; full-stack builds with
              architecture diagrams and deep-dive notes.
            </p>
          </div>
          <Link
            href="/work"
            className="group inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-brand-700 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 transition-colors shrink-0"
          >
            All Projects
            {ArrowRightIcon && (
              <ArrowRightIcon
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            )}
          </Link>
        </div>

        <Projects featuredOnly layout="spotlight" range={[1, 3]} />
      </section>

      {/* Experience & Core Stack */}
      <section
        aria-labelledby="stack-heading"
        className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-zinc-200/80 dark:border-zinc-800/80"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1.5">
            <h2
              id="stack-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance"
            >
              Experience &amp; Core Stack
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 text-pretty">
              Engineering roles across full-stack delivery, relational data
              modeling, and containerized services.
            </p>
          </div>
          <Link
            href="/about"
            className="group inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-brand-700 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 transition-colors shrink-0"
          >
            Full Experience &amp; Bio
            {ArrowRightIcon && (
              <ArrowRightIcon
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            )}
          </Link>
        </div>

        {/* Clean Typographic Experience Ledger */}
        <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80 border-y border-zinc-200/80 dark:border-zinc-800/80 mb-10">
          {about.work.experiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.timeframe}`}
              className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3">
                <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-100">
                  {exp.company}
                </h3>
                <span className="text-sm font-medium text-brand-700 dark:text-brand-400">
                  {exp.role}
                </span>
              </div>
              <time className="font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400 shrink-0">
                {exp.timeframe}
              </time>
            </div>
          ))}
        </div>

        {/* 4-Column Typographic Stack Ledger (zero pill clutter; non-breaking tech names, clean wrapping) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {about.technical.skills.map((group) => {
            const tags = group.tags ?? [];
            return (
              <div
                key={group.title}
                className="flex flex-col gap-2.5 pt-3 border-t border-zinc-200/80 dark:border-zinc-800/80 min-w-0"
              >
                <h3 className="font-heading text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  {group.title}
                </h3>
                <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                  {tags.map((tag, idx) => (
                    <Fragment key={tag.name}>
                      {idx > 0 && " "}
                      <span className="inline-block whitespace-nowrap">
                        <span
                          className={
                            CORE_HIGHLIGHTS.has(tag.name)
                              ? "font-medium text-zinc-950 dark:text-zinc-100"
                              : undefined
                          }
                        >
                          {tag.name}
                        </span>
                        {idx < tags.length - 1 && (
                          <span
                            className="text-zinc-400 dark:text-zinc-600"
                            aria-hidden="true"
                          >
                            ,
                          </span>
                        )}
                      </span>
                    </Fragment>
                  ))}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Blog Section (only if enabled) */}
      {routes["/blog"] && (
        <section
          aria-labelledby="blog-heading"
          className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-zinc-200/80 dark:border-zinc-800/80"
        >
          <div className="flex flex-col gap-1.5 mb-8">
            <h2
              id="blog-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white"
            >
              Latest Writing
            </h2>
          </div>
          <Posts range={[1, 2]} columns="2" />
        </section>
      )}

      {/* Unified Contact Section */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-zinc-200/80 dark:border-zinc-800/80 scroll-mt-24"
      >
        <ContactForm />
      </section>
    </div>
  );
}
