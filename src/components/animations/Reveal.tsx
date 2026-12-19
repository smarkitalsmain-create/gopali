import type { ElementType, ReactNode, CSSProperties, HTMLAttributes } from "react";
import { cn } from "@/lib/utilities";

interface RevealProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  children: ReactNode;
  delay?: number;
}

/**
 * Scroll-triggered reveal without shipping per-element JavaScript.
 * The RevealObserver (mounted once in the root layout) toggles `is-visible`.
 * Content is fully visible when JavaScript or motion is unavailable.
 */
export function Reveal({ as: Tag = "div", children, className, delay = 0, style, ...rest }: RevealProps) {
  return (
    <Tag {...rest} className={cn("reveal", className)} style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}
