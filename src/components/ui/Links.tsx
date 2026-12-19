import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utilities";

type Variant = "primary" | "secondary" | "light" | "ghost-light";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-paper hover:bg-ink border border-navy",
  secondary: "border border-graphite/30 text-graphite hover:border-navy hover:text-navy",
  light: "bg-paper text-ink hover:bg-brass border border-paper",
  "ghost-light": "border border-brass/50 text-paper hover:border-brass hover:text-brass",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  download?: boolean | string;
}

/** Restrained, rectangular call-to-action with minimal movement on hover. */
export function ButtonLink({ href, children, variant = "primary", className, external, download }: ButtonLinkProps) {
  const cls = cn(
    "group inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 text-[0.8125rem] font-semibold tracking-[0.08em] uppercase transition-colors duration-300",
    variants[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      <span aria-hidden className="inline-block transition-transform duration-500 ease-editorial group-hover:translate-x-1">
        →
      </span>
    </>
  );
  if (external || download) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: typeof download === "string" ? download : true } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Editorial text link with animated underline and arrow. */
export function ArrowLink({ href, children, className, external }: { href: string; children: ReactNode; className?: string; external?: boolean }) {
  const cls = cn("group inline-flex items-center gap-2 font-semibold text-navy", className);
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <span aria-hidden className="transition-transform duration-500 ease-editorial group-hover:translate-x-1">→</span>
    </>
  );
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
