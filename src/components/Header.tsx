"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { about, blog, display, gallery, routes, work } from "@/resources";
import { ThemeToggle } from "./ThemeToggle";

interface NavItemProps {
  href: string;
  label: string;
  selected?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ href, label, selected }) => {
  return (
    <Link
      href={href}
      aria-current={selected ? "page" : undefined}
      className={cn(
        "relative inline-flex items-center justify-center min-h-[44px] px-2 sm:px-3 text-xs sm:text-sm font-medium transition-colors rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-offset-zinc-950 whitespace-nowrap",
        selected
          ? "text-brand-600 dark:text-brand-400 font-semibold"
          : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50",
      )}
    >
      <span>{label}</span>
      {selected && (
        <span
          className="absolute inset-x-2 sm:inset-x-3 bottom-2 h-0.5 rounded-full bg-brand-600 dark:bg-brand-400"
          aria-hidden="true"
        />
      )}
    </Link>
  );
};

export const Header = () => {
  const pathname = usePathname() ?? "";

  return (
    <header className="sticky top-0 z-50 w-full bg-zinc-50/92 dark:bg-zinc-950/92 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Wordmark */}
        <Link
          href="/"
          aria-label="Muhammad Shahzeb — Home"
          className="inline-flex items-baseline min-h-[44px] py-2 font-heading font-bold text-[15px] sm:text-[17px] tracking-tight text-zinc-950 dark:text-zinc-50 hover:text-brand-600 dark:hover:text-brand-400 transition-colors shrink-0"
        >
          <span>shahzebx</span>
          <span className="text-brand-600 dark:text-brand-400 font-mono text-xs sm:text-sm font-semibold">
            .dev
          </span>
        </Link>

        {/* Clean editorial navigation */}
        <nav
          className="flex items-center gap-0 sm:gap-1 shrink-0"
          suppressHydrationWarning
          aria-label="Main navigation"
        >
          {routes["/work"] && (
            <NavItem
              href="/work"
              label={work.label}
              selected={pathname.startsWith("/work")}
            />
          )}

          {routes["/about"] && (
            <NavItem
              href="/about"
              label="About"
              selected={pathname === "/about"}
            />
          )}

          {routes["/blog"] && (
            <NavItem
              href="/blog"
              label={blog.label}
              selected={pathname.startsWith("/blog")}
            />
          )}

          {routes["/gallery"] && (
            <NavItem
              href="/gallery"
              label={gallery.label}
              selected={pathname.startsWith("/gallery")}
            />
          )}

          <NavItem href="/#contact" label="Contact" />

          {display.themeSwitcher && (
            <>
              <div
                className="w-px h-4 bg-zinc-200 dark:bg-zinc-800 mx-1 sm:mx-1.5"
                aria-hidden="true"
              />
              <ThemeToggle />
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
