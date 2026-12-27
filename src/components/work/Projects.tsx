import { ProjectCard } from "@/components";
import { cn } from "@/lib/utils";
import { getPosts } from "@/utils/utils";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
  layout?: "grid" | "list" | "spotlight";
  featuredOnly?: boolean;
  archivedOnly?: boolean;
}

export function Projects({
  range,
  exclude,
  layout = "grid",
  featuredOnly = false,
  archivedOnly = false,
}: ProjectsProps) {
  let allProjects = getPosts(["src", "app", "work", "projects"]);

  // Exclude by slug (exact match)
  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  if (featuredOnly) {
    allProjects = allProjects.filter((post) => post.metadata.featured !== false);
  } else if (archivedOnly) {
    allProjects = allProjects.filter((post) => post.metadata.featured === false);
  }

  const sortedProjects = allProjects.sort((a, b) => {
    const orderA = a.metadata.order ?? Number.MAX_SAFE_INTEGER;
    const orderB = b.metadata.order ?? Number.MAX_SAFE_INTEGER;
    if (orderA !== orderB) {
      return orderA - orderB;
    }

    return (
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime()
    );
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  const isList = layout === "list";
  const isSpotlight = layout === "spotlight";

  return (
    <div
      className={cn(
        "w-full",
        isList
          ? "flex flex-col gap-6"
          : "grid grid-cols-1 md:grid-cols-2 gap-6",
      )}
    >
      {displayedProjects.map((post, index) => {
        const cardLayout =
          isSpotlight && index === 0
            ? "featured"
            : isList
              ? "list"
              : "grid";

        return (
          <ProjectCard
            priority={index < 2}
            key={post.slug}
            href={`/work/${post.slug}`}
            images={post.metadata.images}
            imageFit={post.metadata.imageFit}
            title={post.metadata.title}
            subtitle={post.metadata.subtitle}
            publishedAt={post.metadata.publishedAt}
            description={post.metadata.summary}
            content={post.content}
            avatars={
              post.metadata.team?.map((member) => ({ src: member.avatar })) ||
              []
            }
            link={post.metadata.link || ""}
            layout={cardLayout}
            technologies={post.metadata.technologies || []}
            className={isSpotlight && index === 0 ? "md:col-span-2" : undefined}
          />
        );
      })}
    </div>
  );
}
