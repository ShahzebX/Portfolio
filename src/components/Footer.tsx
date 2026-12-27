import Link from "next/link";
import { person, social } from "@/resources";
import { iconLibrary } from "@/resources/icons";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full mt-16 border-t border-zinc-200/80 dark:border-zinc-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
            <span className="font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
              © {currentYear}
            </span>
            <span
              className="text-zinc-300 dark:text-zinc-700"
              aria-hidden="true"
            >
              ·
            </span>
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">
              {person.name}
            </span>
            <span
              className="text-zinc-300 dark:text-zinc-700"
              aria-hidden="true"
            >
              ·
            </span>
            <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
              {person.location}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {social.map((item) => {
              if (!item.link) return null;
              const IconComponent = iconLibrary[item.icon];
              const isMailto = item.link.startsWith("mailto:");
              return (
                <Link
                  key={item.name}
                  href={item.link}
                  target={isMailto ? undefined : "_blank"}
                  rel={isMailto ? undefined : "noopener noreferrer"}
                  aria-label={
                    isMailto ? `Email ${person.name}` : `Visit ${item.name}`
                  }
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-offset-zinc-950"
                >
                  {IconComponent && (
                    <IconComponent className="w-4 h-4" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
