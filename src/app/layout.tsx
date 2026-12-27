import "@/styles/globals.css";
import { cn } from "@/lib/utils";
import { fontSans, fontHeading, fontMono } from "@/lib/fonts";
import Script from "next/script";

import { Analytics } from "@vercel/analytics/next";
import { Footer, Header, RouteGuard, Providers } from "@/components";
import { baseURL, home, person } from "@/resources";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(baseURL),
  title: {
    default: home.title,
    template: `%s | ${person.name}`,
  },
  description: home.description,
  keywords: [
    "Backend Software Engineer",
    "Full-Stack Software Engineer",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "TypeScript",
    "React",
    "Java",
    "Spring Boot",
    "Prisma",
    "Redis",
    "REST APIs",
    person.name,
  ],
  authors: [{ name: person.name, url: baseURL }],
  creator: person.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseURL,
    title: home.title,
    description: home.description,
    siteName: person.name,
    images: [
      {
        url: home.image,
        width: 1280,
        height: 720,
        alt: home.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: home.title,
    description: home.description,
    images: [home.image],
    creator: "@shahzebx",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(fontSans.variable, fontHeading.variable, fontMono.variable)}
    >
      <head suppressHydrationWarning>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const root = document.documentElement;
                  const savedTheme = localStorage.getItem('theme');
                  
                  const resolveTheme = (themeValue) => {
                    if (!themeValue || themeValue === 'system') {
                      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                    }
                    return themeValue;
                  };
                  
                  const resolvedTheme = resolveTheme(savedTheme);
                  root.classList.add(resolvedTheme);
                } catch (e) {
                  console.error('Failed to initialize theme:', e);
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 antialiased">
        <Providers>
          {/* Skip to main content for accessibility (fixed off-screen so focus never reflows siblings) */}
          <a
            href="#main-content"
            className="fixed -top-24 left-4 z-[60] px-4 py-2.5 min-h-[44px] inline-flex items-center bg-brand-600 text-white text-sm font-medium rounded-lg shadow-lg transition-[top] duration-150 focus:top-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-600"
          >
            Skip to main content
          </a>

          {/* Warm archival paper / obsidian canvas (no synthetic glow gradients) */}
          <div
            className="fixed inset-0 -z-10 bg-zinc-50 dark:bg-zinc-950"
            aria-hidden="true"
          />

          <div className="flex flex-col min-h-screen">
            <Header />
            <main id="main-content" className="flex-1 w-full">
              <RouteGuard>{children}</RouteGuard>
            </main>
            <Footer />
          </div>
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
