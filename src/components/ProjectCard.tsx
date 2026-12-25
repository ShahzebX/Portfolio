"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { iconLibrary } from "@/resources/icons";
import { ProjectVisualFrame } from "@/components/work/ProjectVisualFrame";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  imageFit?: "cover" | "contain";
  title: string;
  subtitle?: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  layout?: "grid" | "list";
  technologies?: string[];
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  priority = false,
  images,
  imageFit,
  title,
  subtitle,
  description,
  layout = "grid",
  technologies = [],
}) => {
  const coverImage = images && images.length > 0 ? images[0] : null;
  const ArrowRightIcon = iconLibrary["arrowRight"];
  const isList = layout === "list";

  return (
    <Link
      href={href}
      className="group block w-full focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-4 focus:ring-offset-white dark:focus:ring-offset-zinc-950 rounded-2xl transition-all"
    >
      <article
        className={cn(
          "h-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-200 dark:hover:border-brand-900 hover:-translate-y-1 transition-all duration-300",
          isList
            ? "flex flex-col md:grid md:grid-cols-[1.08fr_1fr] md:items-stretch"
            : "flex flex-col",
        )}
      >
        {/* 16:10 Browser Frame Preview */}
        <div
          className={cn(
            "shrink-0 bg-zinc-50 dark:bg-zinc-950",
            isList
              ? "border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 flex items-center"
              : "border-b border-zinc-200 dark:border-zinc-800",
          )}
        >
          <ProjectVisualFrame
            src={coverImage}
            alt={`${title} preview`}
            title={title}
            fit={imageFit}
            priority={priority}
            hoverZoom
            technologies={technologies}
            sizes={
              isList
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
          />
        </div>

        {/* Content section */}
        <div className="flex flex-col gap-3.5 p-6 flex-1">
          <div className="flex flex-col gap-1.5">
            {subtitle && (
              <p className="text-[11px] font-semibold text-brand-700 dark:text-brand-400 uppercase tracking-wider line-clamp-1">
                {subtitle}
              </p>
            )}
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-2">
              {title}
            </h3>
          </div>

          <p
            className={cn(
              "text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed",
              isList ? "line-clamp-4" : "line-clamp-3",
            )}
          >
            {description}
          </p>

          {/* Technology tags */}
          {technologies.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-auto pt-2">
              {technologies.slice(0, isList ? 6 : 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 rounded-md"
                >
                  {tech}
                </span>
              ))}
              {technologies.length > (isList ? 6 : 4) && (
                <span className="px-2.5 py-1 text-xs font-medium text-zinc-500 dark:text-zinc-500">
                  +{technologies.length - (isList ? 6 : 4)} more
                </span>
              )}
            </div>
          )}

          {/* View project CTA */}
          <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-400 opacity-85 group-hover:opacity-100 transition-all duration-300">
            <span>View Case Study</span>
            {ArrowRightIcon && (
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            )}
          </div>
        </div>
      </article>
    </Link>
  );
};
