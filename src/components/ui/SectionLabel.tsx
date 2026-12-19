import { cn } from "@/lib/utilities";

/** Small uppercase label with an optional index number and fine rule. */
export function SectionLabel({ number, children, className, light }: { number?: string; children: React.ReactNode; className?: string; light?: boolean }) {
  return (
    <p className={cn("eyebrow flex items-center gap-4", light ? "text-brass" : "text-navy", className)}>
      {number && <span className="font-serif text-base font-normal tracking-normal normal-case italic">{number}</span>}
      <span className={cn("h-px w-8", light ? "bg-brass/50" : "bg-navy/40")} aria-hidden />
      <span>{children}</span>
    </p>
  );
}
