import type { Metadata } from "next";
import { baseURL, about, person, work } from "@/resources";
import { Projects } from "@/components/work/Projects";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: work.title,
    description: work.description,
    openGraph: {
      title: work.title,
      description: work.description,
      url: `${baseURL}${work.path}`,
      siteName: person.name,
      images: [`/api/og/generate?title=${encodeURIComponent(work.title)}`],
      type: "website",
    },
  };
}

export default function Work() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: work.title,
            description: work.description,
            url: `${baseURL}${work.path}`,
            author: {
              "@type": "Person",
              name: person.name,
              url: `${baseURL}${about.path}`,
              image: `${baseURL}${person.avatar}`,
            },
          }),
        }}
      />

      {/* Header Section */}
      <header className="mb-10 pb-8 border-b border-zinc-200/80 dark:border-zinc-800/80">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3 text-zinc-950 dark:text-white text-balance">
          {work.label}
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-pretty">
          Architecture case studies covering concurrency-safe APIs, relational
          schema integrity, containerized deployments, and full-stack web apps.
        </p>
      </header>

      {/* Featured Projects */}
      <section aria-labelledby="featured-projects-heading">
        <h2 id="featured-projects-heading" className="sr-only">
          Featured Projects
        </h2>
        <Projects featuredOnly layout="list" />
      </section>

      {/* Earlier & Exploratory Projects */}
      <section
        aria-labelledby="earlier-projects-heading"
        className="mt-16 pt-12 border-t border-zinc-200/80 dark:border-zinc-800/80"
      >
        <div className="mb-8">
          <h2
            id="earlier-projects-heading"
            className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white mb-2"
          >
            Earlier &amp; Exploratory Projects
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Earlier full-stack and deep-learning builds archived from the main
            showcase.
          </p>
        </div>
        <Projects archivedOnly layout="grid" />
      </section>
    </div>
  );
}
