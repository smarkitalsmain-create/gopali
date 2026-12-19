import type { ReactNode } from "react";
import { cn } from "@/lib/utilities";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  className?: string;
}

/** Shared editorial page opening used by inner pages. */
export function PageHeader({ eyebrow, title, intro, aside, className }: PageHeaderProps) {
  return (
    <header className={cn("container-editorial pt-[calc(var(--header-h)+3.5rem)] pb-14 sm:pt-[calc(var(--header-h)+5rem)] sm:pb-20", className)}>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <SectionLabel className="hero-in" >{eyebrow}</SectionLabel>
          <h1 className="display hero-in mt-6 text-[clamp(2.75rem,8vw,7rem)] text-ink [animation-delay:120ms]">{title}</h1>
        </div>
        {(intro || aside) && (
          <div className="hero-in lg:col-span-4 lg:pb-3 [animation-delay:260ms]">
            {intro && <p className="text-lg leading-relaxed text-muted">{intro}</p>}
            {aside}
          </div>
        )}
      </div>
      <div className="rule mt-14 sm:mt-20" />
    </header>
  );
}
