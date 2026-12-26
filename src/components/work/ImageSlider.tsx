"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { iconLibrary } from "@/resources/icons";
import {
  formatSlideCaption,
  ProjectVisualFrame,
} from "@/components/work/ProjectVisualFrame";

interface ImageSliderProps {
  images: string[];
  title: string;
  imageFit?: "cover" | "contain";
  technologies?: string[];
}

const SLIDER_INTERVAL_MS = 4500;

export function ImageSlider({
  images,
  title,
  imageFit,
  technologies = [],
}: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const expandButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const slideCount = images?.length ?? 0;
  const hasImages = slideCount > 0;
  const activeSrc = hasImages ? images[currentIndex % slideCount] : null;
  const previousSrc =
    previousIndex !== null && slideCount > 1
      ? images[previousIndex % slideCount]
      : null;

  const ExpandIcon = iconLibrary["expand"];
  const CloseIcon = iconLibrary["close"];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  const goNext = useCallback(() => {
    if (slideCount <= 1) return;
    setCurrentIndex((prev) => {
      setPreviousIndex(prev);
      return (prev + 1) % slideCount;
    });
  }, [slideCount]);

  const goPrev = useCallback(() => {
    if (slideCount <= 1) return;
    setCurrentIndex((prev) => {
      setPreviousIndex(prev);
      return (prev - 1 + slideCount) % slideCount;
    });
  }, [slideCount]);

  const goToIndex = (index: number) => {
    if (index === currentIndex) return;
    setPreviousIndex(currentIndex);
    setCurrentIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
    requestAnimationFrame(() => expandButtonRef.current?.focus());
  }, []);

  const isPlaying =
    slideCount > 1 &&
    !isHovered &&
    !isManuallyPaused &&
    !isLightboxOpen &&
    !prefersReducedMotion;

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      setPreviousIndex(currentIndex);
      setCurrentIndex((currentIndex + 1) % slideCount);
    }, SLIDER_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [isPlaying, slideCount, currentIndex]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isLightboxOpen, closeLightbox, goNext, goPrev]);

  const handleInlineKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (slideCount <= 1) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  const activeCaption = activeSrc ? formatSlideCaption(activeSrc, title) : title;

  return (
    <>
      <section
        aria-label={`${title} media gallery`}
        onKeyDown={handleInlineKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsHovered(true)}
        onBlurCapture={() => setIsHovered(false)}
      >
        <ProjectVisualFrame
          frameVariant="standalone"
          src={activeSrc}
          previousSrc={previousSrc}
          alt={activeCaption}
          title={title}
          caption={activeCaption}
          fit={imageFit}
          technologies={technologies}
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 896px"
        >
          {hasImages && (
            <>
              {/* Clickable canvas overlay to expand diagram/screenshot */}
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="absolute inset-0 z-[5] cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500"
                aria-label={`Inspect ${activeCaption} fullscreen`}
              />

              {/* Expand & counter badge */}
              <button
                ref={expandButtonRef}
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-zinc-900/65 hover:bg-zinc-900/85 backdrop-blur-sm text-white text-xs font-medium transition-colors"
                aria-label={`Open ${activeCaption} in fullscreen`}
              >
                {ExpandIcon && (
                  <ExpandIcon className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">Expand</span>
              </button>
            </>
          )}

          {hasImages && slideCount > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-zinc-900/65 backdrop-blur-sm text-white hover:bg-zinc-900/85 transition-colors"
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
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-zinc-900/65 backdrop-blur-sm text-white hover:bg-zinc-900/85 transition-colors"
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

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/65 backdrop-blur-sm">
                <div className="flex items-center gap-1.5">
                  {images.map((imgSrc, index) => (
                    <button
                      type="button"
                      key={imgSrc}
                      onClick={() => goToIndex(index)}
                      className={cn(
                        "h-2 rounded-full transition-all",
                        index === currentIndex
                          ? "w-5 bg-white"
                          : "w-2 bg-white/45 hover:bg-white/75",
                      )}
                      aria-label={`Go to slide ${index + 1} of ${slideCount}`}
                    />
                  ))}
                </div>
                <span
                  className="w-px h-3 bg-white/25 mx-0.5"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setIsManuallyPaused((prev) => !prev)}
                  className="text-white/85 hover:text-white transition-colors p-0.5"
                  aria-label={
                    isManuallyPaused ? "Resume slideshow" : "Pause slideshow"
                  }
                  title={
                    isManuallyPaused ? "Resume slideshow" : "Pause slideshow"
                  }
                >
                  {isManuallyPaused ? (
                    <svg
                      className="w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  ) : (
                    <svg
                      className="w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                    </svg>
                  )}
                </button>
              </div>
            </>
          )}
        </ProjectVisualFrame>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && activeSrc && (
        <dialog
          open
          aria-modal="true"
          aria-label={activeCaption}
          className="fixed inset-0 z-[100] m-0 w-full h-full max-w-none max-h-none border-0 flex flex-col bg-zinc-950/95 backdrop-blur-md p-4 sm:p-6"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs tabular-nums text-zinc-400 shrink-0">
                {currentIndex + 1} / {slideCount}
              </span>
              <span className="text-zinc-700" aria-hidden="true">
                ·
              </span>
              <span className="text-sm font-medium text-zinc-100 truncate">
                {activeCaption}
              </span>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:bg-zinc-800 hover:text-white text-xs font-medium transition-colors shrink-0"
              aria-label="Close fullscreen preview"
            >
              {CloseIcon && <CloseIcon className="w-4 h-4" aria-hidden="true" />}
              <span>Close</span>
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative flex-1 max-w-6xl w-full mx-auto min-h-0 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full">
              <Image
                src={activeSrc}
                alt={activeCaption}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            {slideCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-zinc-900/80 border border-zinc-700/80 text-white hover:bg-zinc-800 transition-colors"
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
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-zinc-900/80 border border-zinc-700/80 text-white hover:bg-zinc-800 transition-colors"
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
              </>
            )}
          </div>

          {/* Bottom hint */}
          {slideCount > 1 && (
            <div
              className="flex items-center justify-center gap-2 pt-4"
              onClick={(e) => e.stopPropagation()}
            >
              {images.map((imgSrc, index) => (
                <button
                  type="button"
                  key={imgSrc}
                  onClick={() => goToIndex(index)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    index === currentIndex
                      ? "w-6 bg-brand-400"
                      : "w-2 bg-zinc-600 hover:bg-zinc-400",
                  )}
                  aria-label={`View slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </dialog>
      )}
    </>
  );
}
