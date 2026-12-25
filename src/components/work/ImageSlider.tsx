"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ProjectVisualFrame } from "@/components/work/ProjectVisualFrame";

interface ImageSliderProps {
  images: string[];
  title: string;
  imageFit?: "cover" | "contain";
  technologies?: string[];
}

export function ImageSlider({
  images,
  title,
  imageFit,
  technologies = [],
}: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasImages = Boolean(images && images.length > 0);
  const activeSrc = hasImages ? images[currentIndex] : null;

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const goPrev = () =>
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <ProjectVisualFrame
      frameVariant="standalone"
      src={activeSrc}
      alt={`${title} - Image ${currentIndex + 1}`}
      title={title}
      fit={imageFit}
      technologies={technologies}
      priority
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 896px"
    >
      {hasImages && images.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-zinc-900/60 backdrop-blur-sm text-white hover:bg-zinc-900/80 transition-colors"
            aria-label="Previous image"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={goNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-zinc-900/60 backdrop-blur-sm text-white hover:bg-zinc-900/80 transition-colors"
            aria-label="Next image"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 px-2.5 py-1.5 rounded-full bg-zinc-900/45 backdrop-blur-sm">
            {images.map((imgSrc, index) => (
              <button
                type="button"
                key={imgSrc}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all",
                  index === currentIndex
                    ? "bg-white scale-110"
                    : "bg-white/45 hover:bg-white/75",
                )}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </ProjectVisualFrame>
  );
}
