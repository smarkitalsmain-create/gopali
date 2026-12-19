"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utilities";

/** Copies the email address and announces the result to screen readers. */
export function CopyEmail({ email, className, light }: { email: string; className?: string; light?: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2400);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors",
        light ? "text-brass hover:text-paper" : "text-muted hover:text-navy",
        className,
      )}
    >
      {state === "copied" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      <span>{state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy email"}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied" ? "Email address copied to clipboard" : state === "failed" ? "Could not copy. Please select the address manually." : ""}
      </span>
    </button>
  );
}
