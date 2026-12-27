import Link from "next/link";
import { iconLibrary } from "@/resources/icons";

export default function NotFound() {
  const ArrowLeftIcon = iconLibrary["arrowLeft"];
  const ArrowRightIcon = iconLibrary["arrowRight"];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center min-h-[60vh] py-16">
      <p className="font-mono text-sm font-semibold text-brand-700 dark:text-brand-400 mb-3">
        404
      </p>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white mb-3 text-balance">
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed mb-8 text-pretty">
        The URL you followed doesn&apos;t exist or may have moved. Head back to
        the homepage or browse engineering case studies below.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-brand-600 hover:bg-brand-700 dark:bg-brand-600 dark:hover:bg-brand-500 text-white rounded-lg font-semibold text-sm transition-colors"
        >
          {ArrowLeftIcon && (
            <ArrowLeftIcon className="w-4 h-4" aria-hidden="true" />
          )}
          Back to Home
        </Link>
        <Link
          href="/work"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-lg font-medium text-sm border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors"
        >
          Browse Projects
          {ArrowRightIcon && (
            <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
          )}
        </Link>
      </div>
    </section>
  );
}
