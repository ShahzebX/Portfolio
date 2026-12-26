import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { AboutSectionNav } from "@/components/AboutSectionNav";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { about, baseURL, person, social } from "@/resources";
import { iconLibrary } from "@/resources/icons";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: about.title,
    description: about.description,
    openGraph: {
      title: about.title,
      description: about.description,
      url: `${baseURL}${about.path}`,
      siteName: person.name,
      images: [`/api/og/generate?title=${encodeURIComponent(about.title)}`],
      type: "profile",
    },
  };
}

export default function About() {
  const GlobeIcon = iconLibrary["globe"];

  return (
    <div className="w-full">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            name: about.title,
            description: about.description,
            url: `${baseURL}${about.path}`,
            mainEntity: {
              "@type": "Person",
              name: person.name,
              url: `${baseURL}${about.path}`,
              image: `${baseURL}${person.avatar}`,
            },
          }),
        }}
      />

      {/* Main Layout Grid */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-14">
          {/* Sidebar */}
          <aside className="flex flex-col items-center lg:items-start gap-4 lg:sticky lg:top-24 h-fit">
            {/* Avatar */}
            <div className="relative w-32 h-32 lg:w-44 lg:h-44 rounded-2xl overflow-hidden border border-zinc-200/90 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900">
              <Image
                src={person.avatar}
                alt={`${person.name} - ${person.role}`}
                fill
                priority
                sizes="(max-width: 1024px) 128px, 176px"
                className="w-full h-full object-cover object-top dark:brightness-[0.94] dark:contrast-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0 hidden dark:block bg-gradient-to-t from-zinc-950/55 via-transparent to-zinc-950/15"
                aria-hidden="true"
              />
            </div>

            {/* Location */}
            <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
              {GlobeIcon && (
                <GlobeIcon className="w-4 h-4 text-brand-600 dark:text-brand-400" />
              )}
              <span className="text-xs font-medium">{person.location}</span>
            </div>

            {/* Languages */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-1.5 mb-2">
              {person.languages?.map((lang) => (
                <span
                  key={lang}
                  className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200/70 dark:border-zinc-700/60 text-zinc-700 dark:text-zinc-300 pointer-events-none"
                >
                  {lang}
                </span>
              ))}
            </div>

            {/* Scroll-Spy Navigation */}
            <div className="flex flex-col gap-6 pt-2">
              <AboutSectionNav />
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex flex-col gap-12 lg:gap-16">
            {/* Header */}
            <header className="flex flex-col gap-3">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {person.name}
              </h1>
              <h2 className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl">
                {person.role}
              </h2>
              {/* Socials */}
              <div className="flex flex-wrap gap-2 pt-1">
                <CopyEmailButton email={person.email} />
                {social
                  .filter((item) => item.essential)
                  .map((item) => {
                    const IconComponent = item.icon
                      ? iconLibrary[item.icon]
                      : null;
                    if (!item.link) return null;
                    return (
                      <Link
                        key={item.name}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 bg-white dark:bg-zinc-900/70 border border-zinc-200/90 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/80 rounded-lg transition-colors text-sm text-zinc-800 dark:text-zinc-200 font-medium"
                      >
                        {IconComponent && <IconComponent className="w-4 h-4" />}
                        {item.name}
                      </Link>
                    );
                  })}
              </div>
            </header>

            {/* Introduction */}
            {about.intro.display && (
              <section
                id="introduction"
                className="scroll-mt-24 flex flex-col gap-6 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80"
              >
                <div className="text-base sm:text-[17px] leading-relaxed text-zinc-600 dark:text-zinc-400 space-y-4">
                  {about.intro.description}
                </div>
              </section>
            )}

            {/* Work Experience */}
            {about.work.display && (
              <section
                id="work-experience"
                className="scroll-mt-24 flex flex-col gap-6 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    Work Experience
                  </h3>
                </div>
                <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-2.5 space-y-10">
                  {about.work.experiences.map((experience, index) => (
                    <article key={index} className="relative pl-7 sm:pl-10">
                      <div
                        className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-brand-500 dark:bg-brand-400 ring-4 ring-zinc-50 dark:ring-zinc-950"
                        aria-hidden="true"
                      />

                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                        <h4 className="text-lg font-bold text-zinc-950 dark:text-white">
                          {experience.company}
                        </h4>
                        <time className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                          {experience.timeframe}
                        </time>
                      </div>

                      <div className="text-brand-700 dark:text-brand-400 font-medium text-sm mb-3">
                        {experience.role}
                      </div>

                      <ul className="list-disc text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 space-y-2 pl-4 marker:text-zinc-300 dark:marker:text-zinc-700">
                        {experience.achievements.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>

                      {experience.images && experience.images.length > 0 && (
                        <div className="flex gap-4 mt-6 overflow-x-auto pb-2 scrollbar-hide">
                          {experience.images.map((img, i) => (
                            <div
                              key={i}
                              className="relative shrink-0 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800"
                            >
                              <Image
                                src={img.src}
                                alt={img.alt || "Work image"}
                                width={img.width || 200}
                                height={img.height || 120}
                                className="w-auto h-24 object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {about.studies.display && (
              <section
                id="education"
                className="scroll-mt-24 flex flex-col gap-6 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    Education
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {about.studies.institutions.map((institution, index) => (
                    <div
                      key={index}
                      className="flex flex-col p-5 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200/90 dark:border-zinc-800"
                    >
                      <h4 className="font-bold text-zinc-950 dark:text-zinc-100">
                        {institution.name}
                      </h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                        {institution.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Technical Skills */}
            {about.technical.display && (
              <section
                id="technical-skills"
                className="scroll-mt-24 flex flex-col gap-6 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    Technical Skills
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {about.technical.skills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex flex-col gap-3 p-5 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200/90 dark:border-zinc-800"
                    >
                      <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100 pb-2 border-b border-zinc-200/80 dark:border-zinc-800">
                        {skill.title}
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {skill.tags?.map((tag, tagIndex) => {
                          const TagIcon = tag.icon
                            ? iconLibrary[tag.icon]
                            : null;
                          return (
                            <div
                              key={tagIndex}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800/90 rounded-md border border-zinc-200/70 dark:border-zinc-700/60"
                            >
                              {TagIcon && <TagIcon className="w-3.5 h-3.5" />}
                              {tag.name}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
