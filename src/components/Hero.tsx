"use client";

import Image from "next/image";
import Link from "next/link";
import { home, person, social } from "@/resources";
import { iconLibrary } from "@/resources/icons";

export function Hero() {
  const ArrowRightIcon = iconLibrary["arrowRight"];
  const quickSocials = social.filter(
    (item) => item.name === "GitHub" || item.name === "LinkedIn",
  );

  return (
    <section
      aria-label="Introduction"
      className="w-full pt-10 pb-12 md:pt-14 md:pb-16"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.38fr_0.62fr] gap-8 lg:gap-12 items-center">
          {/* Left Column: Identity, Clear Claim & Actions */}
          <div className="flex flex-col gap-5 order-2 lg:order-1">
            <div className="flex flex-col gap-3">
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                <span className="font-semibold text-zinc-950 dark:text-zinc-50">
                  {person.name}
                </span>
                <span
                  className="text-zinc-300 dark:text-zinc-700"
                  aria-hidden="true"
                >
                  /
                </span>
                <span className="font-medium text-brand-700 dark:text-brand-400">
                  {person.role}
                </span>
                <span
                  className="text-zinc-300 dark:text-zinc-700"
                  aria-hidden="true"
                >
                  /
                </span>
                <span>{person.location}</span>
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.95rem] font-bold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.08] text-balance">
                {home.headline}
              </h1>
            </div>

            <p className="text-base sm:text-[17px] text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl text-pretty">
              {home.subline}
            </p>

            {/* Primary Action (Signal Vermilion) + Secondary CTA + Direct Profiles */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/work"
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-brand-600 hover:bg-brand-700 dark:bg-brand-600 dark:hover:bg-brand-500 text-white rounded-lg font-semibold text-sm transition-colors"
              >
                View Projects
                {ArrowRightIcon && (
                  <ArrowRightIcon
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                )}
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-lg font-medium text-sm border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-100/70 dark:hover:bg-zinc-800/70 transition-colors"
              >
                Get in Touch
              </Link>

              <div className="flex items-center gap-1 sm:ml-2 sm:pl-3 sm:border-l sm:border-zinc-200 dark:sm:border-zinc-800">
                {quickSocials.map((item) => {
                  const Icon = iconLibrary[item.icon];
                  if (!item.link || !Icon) return null;
                  return (
                    <Link
                      key={item.name}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      title={item.name}
                      className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors"
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Portrait */}
          <div className="order-1 lg:order-2 flex justify-start lg:justify-end">
            <div className="relative w-36 h-36 sm:w-48 sm:h-48 lg:w-72 lg:h-72 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
              <Image
                src={person.avatar}
                alt={`${person.name} - ${person.role}`}
                fill
                priority
                sizes="(max-width: 640px) 144px, (max-width: 1024px) 192px, 288px"
                className="object-cover object-top dark:brightness-[0.94] dark:contrast-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0 hidden dark:block bg-gradient-to-t from-zinc-950/45 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
