import type { Metadata } from "next";
import Link from "next/link";
import { about, home, routes } from "@/resources";
import { iconLibrary } from "@/resources/icons";
import { ContactForm, Hero } from "@/components";
import { Posts } from "@/components/blog/Posts";
import { Projects } from "@/components/work/Projects";

export const metadata: Metadata = {
  title: home.title,
  description: home.description,
};

export default function Home() {
  const ArrowRightIcon = iconLibrary["arrowRight"];

  return (
    <div className="w-full flex flex-col pb-12">
      <Hero />

      {/* Selected Projects */}
      <section
        aria-labelledby="projects-heading"
        className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-zinc-200/80 dark:border-zinc-800/80"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1.5">
            <h2
              id="projects-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white"
            >
              Selected Projects
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Transactional backends, real-time architectures, and full-stack
              web systems.
            </p>
          </div>
          <Link
            href="/work"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 transition-colors shrink-0"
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

        <Projects featuredOnly range={[1, 4]} />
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
              className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white"
            >
              Experience &amp; Core Stack
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Recent engineering roles and the production stack I build with.
            </p>
          </div>
          <Link
            href="/about"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 transition-colors shrink-0"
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

        {/* Clean Typographic Experience Ledger (no repetitive card trio) */}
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
              <time className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                {exp.timeframe}
              </time>
            </div>
          ))}
        </div>

        {/* 4-Column Typographic Stack Index */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {about.technical.skills.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.tags?.map((tag) => (
                  <span
                    key={tag.name}
                    className="px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 rounded-md"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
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
