import Link from "next/link";
import { ProjectVisualFrame } from "@/components/work/ProjectVisualFrame";
import { cn } from "@/lib/utils";
import { iconLibrary } from "@/resources/icons";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  imageFit?: "cover" | "contain";
  title: string;
  subtitle?: string;
  publishedAt?: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  layout?: "grid" | "list" | "featured";
  technologies?: string[];
  className?: string;
}

function formatMonthYear(dateString?: string): string {
  if (!dateString) return "";
  const parsed = new Date(
    dateString.includes("T") ? dateString : `${dateString}T00:00:00`,
  );
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  priority = false,
  images,
  imageFit,
  title,
  subtitle,
  publishedAt,
  description,
  layout = "grid",
  technologies = [],
  className,
}) => {
  const slideCount = images?.length ?? 0;
  const heroImage = slideCount > 0 ? images[0] : null;
  const formattedDate = formatMonthYear(publishedAt);

  const ArrowRightIcon = iconLibrary["arrowRight"];
  const isHorizontal = layout === "list" || layout === "featured";
  const maxTags = layout === "featured" ? 6 : layout === "list" ? 6 : 4;

  return (
    <Link
      href={href}
      className={cn(
        "group block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-4 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-offset-zinc-950 rounded-xl transition-colors",
        className,
      )}
    >
      <article
        className={cn(
          "h-full bg-white dark:bg-zinc-900/70 border border-zinc-200/90 dark:border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-200",
          isHorizontal
            ? "flex flex-col md:grid md:grid-cols-[1.12fr_0.88fr] md:items-stretch"
            : "flex flex-col",
        )}
      >
        {/* Static, curated 16:10 hero frame (interactive slideshow lives on /work/[slug]) */}
        <div
          className={cn(
            "shrink-0 bg-zinc-50 dark:bg-zinc-950",
            isHorizontal
              ? "border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 flex items-center"
              : "border-b border-zinc-200 dark:border-zinc-800",
          )}
        >
          <ProjectVisualFrame
            src={heroImage}
            alt={`${title} preview`}
            title={title}
            fit={imageFit}
            priority={priority}
            hoverZoom
            technologies={technologies}
            sizes={
              isHorizontal
                ? "(max-width: 768px) 100vw, 55vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
          />
        </div>

        {/* Content section */}
        <div className="flex flex-col gap-3 p-5 sm:p-6 flex-1">
          <div className="flex flex-col gap-1.5">
            {(layout === "featured" || formattedDate) && (
              <div className="flex items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                {layout === "featured" ? (
                  <span className="text-brand-700 dark:text-brand-400 font-semibold">
                    Flagship build
                  </span>
                ) : (
                  <span />
                )}
                {formattedDate && (
                  <time
                    dateTime={publishedAt}
                    className="font-mono tabular-nums"
                  >
                    {formattedDate}
                  </time>
                )}
              </div>
            )}
            <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-100 group-hover:text-brand-700 dark:group-hover:text-brand-400 transition-colors line-clamp-2 text-balance">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs font-medium text-brand-700 dark:text-brand-400 line-clamp-1">
                {subtitle}
              </p>
            )}
          </div>

          <p
            className={cn(
              "text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed text-pretty",
              isHorizontal ? "line-clamp-4" : "line-clamp-3",
            )}
          >
            {description}
          </p>

          {/* Technology tags */}
          {technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
              {technologies.slice(0, maxTags).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200/70 dark:border-zinc-700/60 text-xs font-medium text-zinc-700 dark:text-zinc-300 rounded-md"
                >
                  {tech}
                </span>
              ))}
              {technologies.length > maxTags && (
                <span className="px-2 py-0.5 font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
                  +{technologies.length - maxTags}
                </span>
              )}
            </div>
          )}

          {/* View project CTA */}
          <div className="mt-1 pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-brand-700 dark:text-brand-400">
              <span>View Case Study</span>
              {ArrowRightIcon && (
                <ArrowRightIcon
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              )}
            </span>
            {slideCount > 1 && (
              <span className="font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
                {slideCount} visuals
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
};
