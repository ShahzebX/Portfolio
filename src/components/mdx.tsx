import Image from "next/image";
import Link from "next/link";
import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import React, { type ReactNode } from "react";
import { slugify as transliterate } from "transliteration";
import { cn } from "@/lib/utils";

type CustomLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

function CustomLink({ href, children, ...props }: CustomLinkProps) {
  if (href.startsWith("/")) {
    return (
      <Link
        href={href}
        className="text-brand-700 dark:text-brand-400 hover:underline underline-offset-4"
        {...props}
      >
        {children}
      </Link>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a
        href={href}
        className="text-brand-700 dark:text-brand-400 hover:underline underline-offset-4"
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-brand-700 dark:text-brand-400 hover:underline underline-offset-4"
      {...props}
    >
      {children}
    </a>
  );
}

function createImage({ alt, src, ...props }: { alt?: string; src: string }) {
  if (!src) {
    console.error("Image requires a valid 'src' property.");
    return null;
  }

  return (
    <div className="relative w-full my-5 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800">
      <Image
        src={src}
        alt={alt || ""}
        width={960}
        height={540}
        className="w-full h-auto object-cover object-center"
        sizes="(max-width: 960px) 100vw, 960px"
        {...props}
      />
    </div>
  );
}

export function slugifyHeading(str: string): string {
  const strWithAnd = str.replace(/&/g, " and ");
  return transliterate(strWithAnd, {
    lowercase: true,
    separator: "-",
  }).replace(/--+/g, "-");
}

function createHeading(as: "h1" | "h2" | "h3" | "h4" | "h5" | "h6") {
  const sizeMap = {
    h1: "text-3xl font-bold mt-10 mb-4",
    h2: "text-2xl font-bold tracking-tight mt-10 first:mt-0 mb-4 pb-2 border-b border-zinc-200/70 dark:border-zinc-800/70",
    h3: "text-lg font-semibold mt-7 mb-3",
    h4: "text-base font-semibold mt-6 mb-2",
    h5: "text-sm font-semibold mt-5 mb-2",
    h6: "text-sm font-semibold mt-4 mb-2",
  };

  const CustomHeading = ({ children, ...props }: { children: ReactNode }) => {
    const text = typeof children === "string" ? children : String(children ?? "");
    const slug = slugifyHeading(text);
    const HeadingTag = as;
    return (
      <HeadingTag
        id={slug}
        className={cn(
          sizeMap[as],
          "scroll-mt-24 text-zinc-950 dark:text-white text-balance",
        )}
        {...props}
      >
        <a
          href={`#${slug}`}
          className="hover:text-brand-700 dark:hover:text-brand-400 transition-colors"
        >
          {children}
        </a>
      </HeadingTag>
    );
  };

  CustomHeading.displayName = `${as}`;
  return CustomHeading;
}

function createParagraph({ children }: { children: ReactNode }) {
  return (
    <p className="text-zinc-700 dark:text-zinc-300 my-3.5 leading-7 text-pretty">
      {children}
    </p>
  );
}

function createStrong({ children }: { children: ReactNode }) {
  return (
    <strong className="font-semibold text-zinc-950 dark:text-zinc-100">
      {children}
    </strong>
  );
}

function createInlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200/70 dark:border-zinc-700/60 text-[13px] font-mono text-zinc-900 dark:text-zinc-100">
      {children}
    </code>
  );
}

function createCodeBlock(props: React.HTMLAttributes<HTMLPreElement>) {
  if (React.isValidElement<{ className?: string; children?: ReactNode }>(props.children)) {
    const { className, children } = props.children.props;
    if (className) {
      const language = className.replace("language-", "");

      return (
        <div className="my-5 rounded-xl overflow-hidden border border-zinc-200/90 dark:border-zinc-800 bg-zinc-950">
          <div className="flex items-center justify-between px-4 py-2 bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200/80 dark:border-zinc-800">
            <span className="font-mono text-xs font-semibold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
              {language}
            </span>
          </div>
          <pre className="p-4 overflow-x-auto bg-zinc-50 dark:bg-zinc-950">
            <code className="text-[13px] leading-6 font-mono text-zinc-900 dark:text-zinc-200">
              {children}
            </code>
          </pre>
        </div>
      );
    }
  }

  return <pre {...props} />;
}

function createList(as: "ul" | "ol") {
  return ({ children }: { children: ReactNode }) => {
    const Tag = as;
    return (
      <Tag
        className={cn(
          "my-4 pl-5 space-y-2.5 text-zinc-700 dark:text-zinc-300 marker:text-zinc-400 dark:marker:text-zinc-600",
          as === "ul" ? "list-disc" : "list-decimal",
        )}
      >
        {children}
      </Tag>
    );
  };
}

function createListItem({ children }: { children: ReactNode }) {
  return <li className="leading-7 text-pretty">{children}</li>;
}

function createHR() {
  return (
    <div className="w-full flex justify-center my-8">
      <hr className="w-40 border-zinc-200 dark:border-zinc-800" />
    </div>
  );
}

function createBlockquote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="my-5 pl-4 border-l-2 border-brand-500 italic text-zinc-600 dark:text-zinc-400">
      {children}
    </blockquote>
  );
}

function createTable({ children }: { children: ReactNode }) {
  return (
    <div className="my-5 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className="w-full border-collapse text-sm">{children}</table>
    </div>
  );
}

function createTableHead({ children }: { children: ReactNode }) {
  return <thead className="bg-zinc-100 dark:bg-zinc-900">{children}</thead>;
}

function createTableRow({ children }: { children: ReactNode }) {
  return (
    <tr className="border-b border-zinc-200 dark:border-zinc-800 last:border-b-0">
      {children}
    </tr>
  );
}

function createTableCell({ children }: { children: ReactNode }) {
  return (
    <td className="px-4 py-2.5 text-zinc-700 dark:text-zinc-300">{children}</td>
  );
}

function createTableHeaderCell({ children }: { children: ReactNode }) {
  return (
    <th className="px-4 py-2.5 text-left font-semibold text-zinc-950 dark:text-white">
      {children}
    </th>
  );
}

const components = {
  p: createParagraph as any,
  strong: createStrong as any,
  h1: createHeading("h1") as any,
  h2: createHeading("h2") as any,
  h3: createHeading("h3") as any,
  h4: createHeading("h4") as any,
  h5: createHeading("h5") as any,
  h6: createHeading("h6") as any,
  img: createImage as any,
  a: CustomLink as any,
  code: createInlineCode as any,
  pre: createCodeBlock as any,
  ol: createList("ol") as any,
  ul: createList("ul") as any,
  li: createListItem as any,
  hr: createHR as any,
  blockquote: createBlockquote as any,
  table: createTable as any,
  thead: createTableHead as any,
  tr: createTableRow as any,
  td: createTableCell as any,
  th: createTableHeaderCell as any,
};

type CustomMDXProps = MDXRemoteProps & {
  components?: typeof components;
};

export function CustomMDX(props: CustomMDXProps) {
  return (
    <MDXRemote
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  );
}
