"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { iconLibrary } from "@/resources/icons";
import { ProjectVisualFrame } from "@/components/work/ProjectVisualFrame";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  imageFit?: "cover" | "contain";
  slideOffsetIndex?: number;
  title: string;
  subtitle?: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  layout?: "grid" | "list";
  technologies?: string[];
}

const CARD_SLIDE_INTERVAL_MS = 4200;
const STAGGER_STEP_MS = 1400;

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  priority = false,
  images,
  imageFit,
  slideOffsetIndex = 0,
  title,
  subtitle,
  description,
  layout = "grid",
  technologies = [],
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [hasStaggered, setHasStaggered] = useState(slideOffsetIndex === 0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const slideCount = images?.length ?? 0;
  const activeImage = slideCount > 0 ? images[currentIndex % slideCount] : null;
  const previousImage =
    previousIndex !== null && slideCount > 1
      ? images[previousIndex % slideCount]
      : null;

  const ArrowRightIcon = iconLibrary["arrowRight"];
  const isList = layout === "list";

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (slideCount <= 1 || isPaused || prefersReducedMotion) return;

    const delay = hasStaggered
      ? CARD_SLIDE_INTERVAL_MS
      : CARD_SLIDE_INTERVAL_MS + (slideOffsetIndex % 4) * STAGGER_STEP_MS;

    const timer = setTimeout(() => {
      if (!hasStaggered) setHasStaggered(true);
      setPreviousIndex(currentIndex);
      setCurrentIndex((currentIndex + 1) % slideCount);
    }, delay);

    return () => clearTimeout(timer);
  }, [
    slideCount,
    isPaused,
    prefersReducedMotion,
    currentIndex,
    hasStaggered,
    slideOffsetIndex,
  ]);

  const handleSelectSlide = (
    event: React.MouseEvent<HTMLButtonElement>,
    index: number,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    if (index === currentIndex) return;
    setHasStaggered(true);
    setPreviousIndex(currentIndex);
    setCurrentIndex(index);
  };

  return (
    <Link
      href={href}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="group block w-full focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-4 focus:ring-offset-zinc-50 dark:focus:ring-offset-zinc-950 rounded-xl transition-colors"
    >
      <article
        className={cn(
          "h-full bg-white dark:bg-zinc-900/70 border border-zinc-200/90 dark:border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-200",
          isList
            ? "flex flex-col md:grid md:grid-cols-[1.08fr_1fr] md:items-stretch"
            : "flex flex-col",
        )}
      >
        {/* 16:10 Browser Frame Slideshow Preview */}
        <div
          className={cn(
            "shrink-0 bg-zinc-50 dark:bg-zinc-950",
            isList
              ? "border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 flex items-center"
              : "border-b border-zinc-200 dark:border-zinc-800",
          )}
        >
          <ProjectVisualFrame
            src={activeImage}
            previousSrc={previousImage}
            alt={`${title} preview ${currentIndex + 1}`}
            title={title}
            fit={imageFit}
            priority={priority}
            hoverZoom
            technologies={technologies}
            sizes="(max-width: 768px) 100vw, 50vw"
          >
            {slideCount > 1 && (
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2 py-1 rounded-full bg-zinc-900/60 backdrop-blur-sm">
                {images.map((imgSrc, index) => (
                  <button
                    type="button"
                    key={imgSrc}
                    onClick={(event) => handleSelectSlide(event, index)}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      index === currentIndex
                        ? "w-4 bg-white"
                        : "w-1.5 bg-white/45 hover:bg-white/80",
                    )}
                    aria-label={`Show slide ${index + 1} of ${slideCount} for ${title}`}
                  />
                ))}
              </div>
            )}
          </ProjectVisualFrame>
        </div>

        {/* Content section */}
        <div className="flex flex-col gap-3 p-5 sm:p-6 flex-1">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-100 group-hover:text-brand-700 dark:group-hover:text-brand-400 transition-colors line-clamp-2">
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
              "text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed",
              isList ? "line-clamp-4" : "line-clamp-3",
            )}
          >
            {description}
          </p>

          {/* Technology tags */}
          {technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
              {technologies.slice(0, isList ? 6 : 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200/70 dark:border-zinc-700/60 text-xs font-medium text-zinc-700 dark:text-zinc-300 rounded-md"
                >
                  {tech}
                </span>
              ))}
              {technologies.length > (isList ? 6 : 4) && (
                <span className="px-2 py-0.5 font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
                  +{technologies.length - (isList ? 6 : 4)}
                </span>
              )}
            </div>
          )}

          {/* View project CTA */}
          <div className="mt-1 pt-2.5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center gap-1.5 text-xs font-semibold text-brand-700 dark:text-brand-400">
            <span>View Case Study</span>
            {ArrowRightIcon && (
              <ArrowRightIcon
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            )}
          </div>
        </div>
      </article>
    </Link>
  );
};
