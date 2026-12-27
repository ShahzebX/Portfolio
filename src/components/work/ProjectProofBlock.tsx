import Link from "next/link";
import { iconLibrary } from "@/resources/icons";

type ProjectProofBlockProps = {
  githubRepoUrl?: string;
  demoUrl?: string;
  responsibilities?: string[];
  engineeringNotes?: string[];
};

const sanitizeUrl = (url?: string): string => {
  const value = url?.trim();
  return value && !/^todo\b/i.test(value) ? value : "";
};

export function ProjectProofBlock({
  githubRepoUrl,
  demoUrl,
  responsibilities,
  engineeringNotes,
}: ProjectProofBlockProps) {
  const cleanGithubRepoUrl = sanitizeUrl(githubRepoUrl);
  const cleanDemoUrl = sanitizeUrl(demoUrl);
  const cleanResponsibilities = (responsibilities || [])
    .map((item) => item.trim())
    .filter(Boolean);
  const cleanEngineeringNotes = (engineeringNotes || [])
    .map((item) => item.trim())
    .filter(Boolean);

  const hasResponsibilities = cleanResponsibilities.length > 0;
  const hasEngineeringNotes = cleanEngineeringNotes.length > 0;

  const ArrowUpRightIcon = iconLibrary["arrowUpRight"];
  const ArrowRightIcon = iconLibrary["arrowRight"];

  return (
    <div className="w-full bg-white dark:bg-zinc-900/70 border border-zinc-200/90 dark:border-zinc-800 rounded-xl p-5 sm:p-6 flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2.5 pb-4 border-b border-zinc-200/80 dark:border-zinc-800">
        <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mr-1">
          Links &amp; access
        </span>
        {cleanDemoUrl && (
          <Link
            href={cleanDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 dark:bg-brand-600 dark:hover:bg-brand-500 text-white text-xs font-semibold transition-colors"
          >
            <span>Live Demo</span>
            {ArrowUpRightIcon && (
              <ArrowUpRightIcon className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </Link>
        )}
        {cleanGithubRepoUrl ? (
          <Link
            href={cleanGithubRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200/80 dark:border-zinc-700/60 text-zinc-800 dark:text-zinc-200 text-xs font-medium hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors"
          >
            <span>GitHub Repository</span>
            {ArrowUpRightIcon && (
              <ArrowUpRightIcon className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </Link>
        ) : (
          <>
            <span className="inline-flex items-center min-h-[40px] px-3 py-2 rounded-lg bg-zinc-100/80 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-800 font-mono text-xs text-zinc-600 dark:text-zinc-400">
              Private Repository
            </span>
            <Link
              href="/#contact"
              className="group inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200/80 dark:border-zinc-700/60 text-zinc-800 dark:text-zinc-200 text-xs font-medium hover:border-brand-500/60 hover:text-brand-700 dark:hover:text-brand-400 transition-colors"
            >
              <span>Request Code Walkthrough</span>
              {ArrowRightIcon && (
                <ArrowRightIcon
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              )}
            </Link>
          </>
        )}
      </div>

      {(hasResponsibilities || hasEngineeringNotes) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hasResponsibilities && (
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-brand-700 dark:text-brand-400">
                Scope &amp; Architecture
              </span>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed list-disc pl-4 marker:text-zinc-300 dark:marker:text-zinc-700 text-pretty">
                {cleanResponsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {hasEngineeringNotes && (
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-brand-700 dark:text-brand-400">
                Key Engineering Notes
              </span>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed list-disc pl-4 marker:text-zinc-300 dark:marker:text-zinc-700 text-pretty">
                {cleanEngineeringNotes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
