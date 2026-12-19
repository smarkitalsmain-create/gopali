import { cn } from "@/lib/utilities";

/**
 * Original GV monogram. A high-contrast serif G interlocked with a
 * Didone-style V (thick left stroke, hairline right) inside a fine ring.
 * Pure SVG paths, so it renders identically as logo, favicon and OG image.
 */
export const MONOGRAM_PATHS = {
  ring: "M50 4a46 46 0 1 1 0 92a46 46 0 1 1 0-92",
  g: "M54.85 35.15A21 21 0 1 0 60.9 52.5",
  gBar: "M48.5 52.5H61.5",
  gSpur: "M61 52.5V63",
  vThick: "M51.5 30L66 72",
  vThin: "M66 72L80.5 30",
  serifL: "M46.5 30H57",
  serifR: "M76.5 30H84.5",
};

interface MonogramProps {
  className?: string;
  title?: string;
  animate?: boolean;
  ring?: boolean;
  /** Hide from assistive technology when used as decoration. */
  decorative?: boolean;
}

export function Monogram({ className, title = "GV monogram", animate = false, ring = true, decorative = false }: MonogramProps) {
  const p = MONOGRAM_PATHS;
  return (
    <svg
      viewBox="0 0 100 100"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative || undefined}
      className={cn("monogram", animate && "monogram-animate", className)}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      {!decorative && <title>{title}</title>}
      {ring && <path d={p.ring} strokeWidth="1" pathLength={1} className="mg-ring" />}
      <path d={p.g} strokeWidth="4.2" pathLength={1} className="mg-stroke" />
      <path d={p.gBar} strokeWidth="1.4" pathLength={1} className="mg-stroke" />
      <path d={p.gSpur} strokeWidth="1.4" pathLength={1} className="mg-stroke" />
      <path d={p.vThick} strokeWidth="4.2" pathLength={1} className="mg-stroke" />
      <path d={p.vThin} strokeWidth="1.2" pathLength={1} className="mg-stroke" />
      <path d={p.serifL} strokeWidth="1.2" pathLength={1} className="mg-stroke" />
      <path d={p.serifR} strokeWidth="1.2" pathLength={1} className="mg-stroke" />
    </svg>
  );
}
