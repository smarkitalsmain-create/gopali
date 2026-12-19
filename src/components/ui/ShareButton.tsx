"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import { cn } from "@/lib/utilities";

/** Uses the native share sheet when available, otherwise copies the link. */
export function ShareButton({ title, text, url, className, label = "Share" }: { title: string; text?: string; url?: string; className?: string; label?: string }) {
  const [status, setStatus] = useState("");

  async function share() {
    const shareUrl = url ?? window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setStatus("Link copied");
    } catch {
      /* user dismissed the share sheet */
    }
    window.setTimeout(() => setStatus(""), 2400);
  }

  return (
    <button
      type="button"
      onClick={share}
      className={cn("inline-flex min-h-11 items-center gap-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase transition-colors hover:text-navy", className)}
    >
      <Share2 className="size-4" aria-hidden />
      <span>{status || label}</span>
      <span className="sr-only" role="status" aria-live="polite">{status}</span>
    </button>
  );
}
