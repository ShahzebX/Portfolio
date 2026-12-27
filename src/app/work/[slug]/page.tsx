import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CustomMDX, ScrollToHash } from "@/components";
import { slugifyHeading } from "@/components/mdx";
import {
  CaseStudyToc,
  type TocHeading,
} from "@/components/work/CaseStudyToc";
import { ImageSlider } from "@/components/work/ImageSlider";
import { ProjectProofBlock } from "@/components/work/ProjectProofBlock";
import { Projects } from "@/components/work/Projects";
import { about, baseURL, person, work } from "@/resources";
import { iconLibrary } from "@/resources/icons";
import { formatDate } from "@/utils/formatDate";
import { getPosts } from "@/utils/utils";

function extractH2Headings(mdxSource: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const withoutCodeBlocks = mdxSource.replace(/```[\s\S]*?```/g, "");
  const regex = /^##\s+(.+)$/gm;
  let match = regex.exec(withoutCodeBlocks);
  while (match !== null) {
    const raw = match[1]?.trim();
    if (raw) {
      const label = raw.replace(/[*_`]/g, "");
      headings.push({
        id: slugifyHeading(label),
        label,
      });
    }
    match = regex.exec(withoutCodeBlocks);
  }
  return headings;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "work", "projects"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = getPosts(["src", "app", "work", "projects"]);
  const post = posts.find((item) => item.slug === slugPath);

  if (!post) return {};

  return {
    title: post.metadata.title,
    description: post.metadata.summary,
    openGraph: {
      title: post.metadata.title,
      description: post.metadata.summary,
      url: `${baseURL}${work.path}/${post.slug}`,
      siteName: person.name,
      images: [
        post.metadata.image || `/api/og/generate?title=${post.metadata.title}`,
      ],
      type: "article",
    },
  };
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const post = getPosts(["src", "app", "work", "projects"]).find(
    (item) => item.slug === slugPath,
  );

  if (!post) {
    notFound();
  }

  const avatars =
    post.metadata.team?.map((member) => ({
      src: member.avatar,
    })) || [];

  const githubRepoUrl = post.metadata.github || "";
  const demoUrl = post.metadata.demo || post.metadata.link;
  const formattedDate = post.metadata.publishedAt
    ? formatDate(post.metadata.publishedAt)
    : "";
  const tocHeadings = extractH2Headings(post.content);

  const ArrowLeftIcon = iconLibrary["arrowLeft"];
  const ArrowRightIcon = iconLibrary["arrowRight"];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 flex flex-col gap-8">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.metadata.title,
            description: post.metadata.summary,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            url: `${baseURL}${work.path}/${post.slug}`,
            image:
              post.metadata.image ||
              `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`,
            author: {
              "@type": "Person",
              name: person.name,
              url: `${baseURL}${about.path}`,
              image: `${baseURL}${person.avatar}`,
            },
          }),
        }}
      />

      {/* Back Link */}
      <div>
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-brand-700 dark:hover:text-brand-400 transition-colors"
        >
          {ArrowLeftIcon && (
            <ArrowLeftIcon className="w-4 h-4" aria-hidden="true" />
          )}
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Header */}
      <header className="flex flex-col gap-3 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white leading-tight text-balance">
          {post.metadata.title}
        </h1>
        {post.metadata.subtitle && (
          <p className="text-sm font-medium text-brand-700 dark:text-brand-400 text-pretty">
            {post.metadata.subtitle}
          </p>
        )}
        <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1 max-w-[54ch] text-pretty">
          {post.metadata.summary}
        </p>

        {/* Tech Tags */}
        {post.metadata.technologies && post.metadata.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {post.metadata.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200/70 dark:border-zinc-700/60 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Author & Date Row */}
        {post.metadata.team && post.metadata.team.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {avatars.length > 0 && (
              <div className="flex -space-x-2" aria-hidden="true">
                {avatars.slice(0, 4).map((avatar, index) => (
                  <div
                    key={index}
                    className="w-8 h-8 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-800"
                  >
                    <Image
                      src={avatar.src}
                      alt=""
                      width={40}
                      height={40}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>
            )}
            <span className="text-sm text-zinc-600 dark:text-zinc-400">
              {post.metadata.team.map((member, idx) => (
                <span key={member.name}>
                  {idx > 0 && <span className="text-zinc-400">, </span>}
                  <Link
                    href={member.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-zinc-900 dark:text-zinc-200 hover:text-brand-700 dark:hover:text-brand-400 transition-colors"
                  >
                    {member.name}
                  </Link>
                  {member.role && (
                    <span className="text-zinc-600 dark:text-zinc-400">
                      {" "}
                      · {member.role}
                    </span>
                  )}
                </span>
              ))}
              {formattedDate && (
                <time
                  dateTime={post.metadata.publishedAt}
                  className="font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400"
                >
                  {" "}
                  · {formattedDate}
                </time>
              )}
            </span>
          </div>
        )}
      </header>

      {/* Hero Image / Slider */}
      <div className="w-full">
        <ImageSlider
          images={post.metadata.images}
          title={post.metadata.title}
          imageFit={post.metadata.imageFit}
          technologies={post.metadata.technologies}
        />
      </div>

      {/* Proof Block */}
      <ProjectProofBlock
        githubRepoUrl={githubRepoUrl}
        demoUrl={demoUrl}
        responsibilities={post.metadata.responsibilities}
        engineeringNotes={post.metadata.engineeringNotes}
      />

      {/* Article Content + Sticky Right-Rail Section TOC */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_200px] gap-10 lg:gap-12 items-start pt-2">
        <article className="max-w-[56ch] w-full min-w-0">
          <CustomMDX source={post.content} />
        </article>
        <CaseStudyToc headings={tocHeadings} />
      </div>

      {/* Related Projects */}
      <div className="w-full flex flex-col gap-6 pt-12 mt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Related Projects
          </h2>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-brand-700 dark:text-brand-400 hover:underline underline-offset-4"
          >
            <span>View All</span>
            {ArrowRightIcon && (
              <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
            )}
          </Link>
        </div>
        <Projects featuredOnly exclude={[post.slug]} range={[1, 2]} />
      </div>

      <ScrollToHash />
    </section>
  );
}
