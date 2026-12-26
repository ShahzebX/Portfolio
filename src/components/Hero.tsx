"use client";

import Image from "next/image";
import Link from "next/link";
import { home, person, social } from "@/resources";
import { iconLibrary } from "@/resources/icons";

export function Hero() {
  const ArrowRightIcon = iconLibrary["arrowRight"];
  const GlobeIcon = iconLibrary["globe"];
  const quickSocials = social.filter(
    (item) => item.name === "GitHub" || item.name === "LinkedIn",
  );

  return (
    <section
      aria-label="Introduction"
      className="w-full pt-4 pb-12 md:pt-8 md:pb-16"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-8 lg:gap-12 items-center">
          {/* Left Column: Identity, Role & CTAs */}
          <div className="flex flex-col gap-5 order-2 lg:order-1">
            {/* Primary Display Name + Role */}
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                <span className="font-semibold text-zinc-950 dark:text-zinc-100">
                  {person.name}
                </span>
                <span
                  className="text-zinc-300 dark:text-zinc-700"
                  aria-hidden="true"
                >
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                  {GlobeIcon && (
                    <GlobeIcon
                      className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400"
                      aria-hidden="true"
                    />
                  )}
                  {person.location}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.08] text-balance">
                {home.headline}
              </h1>
            </div>

            {/* Subline */}
            <p className="text-base sm:text-[17px] text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
              {home.subline}
            </p>

            {/* Featured Work Link */}
            {home.featured.display && (
              <div className="pt-0.5">
                <Link
                  href={home.featured.href || "/work"}
                  aria-label="Open featured case study"
                  className="group inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200/90 dark:border-zinc-800 hover:border-brand-400/70 dark:hover:border-brand-700 transition-colors max-w-full"
                >
                  <span
                    className="inline-flex rounded-full h-2 w-2 bg-brand-500 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-brand-700 dark:text-brand-400 shrink-0">
                    Latest build
                  </span>
                  <span
                    className="text-zinc-300 dark:text-zinc-700"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                  <span className="truncate">{home.featured.title}</span>
                  {ArrowRightIcon && (
                    <ArrowRightIcon
                      className="w-3.5 h-3.5 shrink-0 text-zinc-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </div>
            )}

            {/* Primary CTAs & Quick Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 rounded-lg font-medium text-sm hover:bg-zinc-800 dark:hover:bg-white transition-colors"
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
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-lg font-medium text-sm border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors"
              >
                Get in Touch
              </Link>

              <div className="flex items-center gap-1.5 sm:ml-2 sm:pl-3 sm:border-l sm:border-zinc-200 dark:sm:border-zinc-800">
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
                      className="p-2.5 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors"
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Portrait with Dark-Mode Tonal Integration */}
          <div className="order-1 lg:order-2 flex justify-start lg:justify-end">
            <div className="relative w-36 h-36 sm:w-48 sm:h-48 lg:w-72 lg:h-72 rounded-2xl overflow-hidden border border-zinc-200/90 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900">
              <Image
                src={person.avatar}
                alt={`${person.name} - ${person.role}`}
                fill
                priority
                sizes="(max-width: 640px) 144px, (max-width: 1024px) 192px, 288px"
                className="object-cover object-top dark:brightness-[0.94] dark:contrast-[1.03]"
              />
              {/* Subtle dark-mode tonal blend so studio gray edge sits naturally on zinc-950 */}
              <div
                className="pointer-events-none absolute inset-0 hidden dark:block bg-gradient-to-t from-zinc-950/55 via-transparent to-zinc-950/15"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 hidden dark:block ring-1 ring-inset ring-white/10 rounded-2xl"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
