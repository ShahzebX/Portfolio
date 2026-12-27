import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
  const ArrowRightIcon = iconLibrary["arrowRight"];
  const externalSocials = social.filter(
    (item) => item.essential && item.link && !item.link.startsWith("mailto:"),
  );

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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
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
                <GlobeIcon
                  className="w-4 h-4 text-brand-600 dark:text-brand-400"
                  aria-hidden="true"
                />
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

            {/* Desktop Scroll-Spy Navigation */}
            <div className="flex flex-col gap-6 pt-2">
              <AboutSectionNav variant="sidebar" />
            </div>
          </aside>

          {/* Primary Column (div inside root layout's single <main>) */}
          <div className="flex flex-col gap-12 lg:gap-16 min-w-0">
            {/* Header */}
            <header className="flex flex-col gap-3">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white text-balance">
                {person.name}
              </h1>
              <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed max-w-2xl text-pretty">
                {person.role}
              </p>
              {/* Socials */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <CopyEmailButton email={person.email} />
                {externalSocials.map((item) => {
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
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2 bg-white dark:bg-zinc-900/70 border border-zinc-200/90 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/80 rounded-lg transition-colors text-sm text-zinc-800 dark:text-zinc-200 font-medium"
                    >
                      {IconComponent && (
                        <IconComponent className="w-4 h-4" aria-hidden="true" />
                      )}
                      {item.name}
                    </Link>
                  );
                })}
              </div>

              {/* Mobile / Tablet Section Jump Bar */}
              <div className="pt-3 lg:hidden">
                <AboutSectionNav variant="mobile" />
              </div>
            </header>

            {/* Introduction */}
            {about.intro.display && (
              <section
                id="introduction"
                aria-labelledby="introduction-heading"
                className="scroll-mt-24 flex flex-col gap-6 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80"
              >
                <h2 id="introduction-heading" className="sr-only">
                  Introduction
                </h2>
                <div className="text-base sm:text-[17px] leading-relaxed text-zinc-600 dark:text-zinc-400 space-y-4 text-pretty max-w-prose">
                  {about.intro.description}
                </div>
              </section>
            )}

            {/* Work Experience */}
            {about.work.display && (
              <section
                id="work-experience"
                aria-labelledby="work-experience-heading"
                className="scroll-mt-24 flex flex-col gap-6 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80"
              >
                <div className="flex items-center justify-between">
                  <h2
                    id="work-experience-heading"
                    className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white"
                  >
                    Work Experience
                  </h2>
                </div>
                <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-2.5 space-y-10">
                  {about.work.experiences.map((experience) => (
                    <article
                      key={`${experience.company}-${experience.timeframe}`}
                      className="relative pl-7 sm:pl-10"
                    >
                      <div
                        className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-brand-500 dark:bg-brand-400 ring-4 ring-zinc-50 dark:ring-zinc-950"
                        aria-hidden="true"
                      />

                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                        <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                          {experience.company}
                        </h3>
                        <time className="text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                          {experience.timeframe}
                        </time>
                      </div>

                      <div className="text-brand-700 dark:text-brand-400 font-medium text-sm mb-3">
                        {experience.role}
                      </div>

                      <ul className="list-disc text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 space-y-2 pl-4 marker:text-zinc-300 dark:marker:text-zinc-700 text-pretty max-w-prose">
                        {experience.achievements.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {about.studies.display && (
              <section
                id="education"
                aria-labelledby="education-heading"
                className="scroll-mt-24 flex flex-col gap-6 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80"
              >
                <div className="flex items-center justify-between">
                  <h2
                    id="education-heading"
                    className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white"
                  >
                    Education
                  </h2>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {about.studies.institutions.map((institution) => (
                    <div
                      key={institution.name}
                      className="flex flex-col p-5 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200/90 dark:border-zinc-800"
                    >
                      <h3 className="font-bold text-zinc-950 dark:text-zinc-100">
                        {institution.name}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed text-pretty">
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
                aria-labelledby="technical-skills-heading"
                className="scroll-mt-24 flex flex-col gap-6 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80"
              >
                <div className="flex items-center justify-between">
                  <h2
                    id="technical-skills-heading"
                    className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white"
                  >
                    Technical Skills
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {about.technical.skills.map((skill) => (
                    <div
                      key={skill.title}
                      className="flex flex-col gap-3 p-5 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200/90 dark:border-zinc-800"
                    >
                      <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100 pb-2 border-b border-zinc-200/80 dark:border-zinc-800">
                        {skill.title}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {skill.tags?.map((tag) => {
                          const TagIcon = tag.icon
                            ? iconLibrary[tag.icon]
                            : null;
                          return (
                            <div
                              key={tag.name}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800/90 rounded-md border border-zinc-200/70 dark:border-zinc-700/60"
                            >
                              {TagIcon && (
                                <TagIcon
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                              )}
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

            {/* Closing CTA */}
            <div className="pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Interested in architecture details or want to connect?
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/work"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors"
                >
                  Browse Projects
                </Link>
                <Link
                  href="/#contact"
                  className="group inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold bg-brand-600 hover:bg-brand-700 dark:bg-brand-600 dark:hover:bg-brand-500 text-white transition-colors"
                >
                  Get in Touch
                  {ArrowRightIcon && (
                    <ArrowRightIcon
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
