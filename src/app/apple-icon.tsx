import { ImageResponse } from "next/og";
import { MONOGRAM_PATHS as p } from "@/components/ui/Monogram";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0E1A2B" }}>
        <svg width={150} height={150} viewBox="0 0 100 100" fill="none" stroke="#FFFFFF" strokeLinecap="round">
          <path d={p.g} strokeWidth="5.5" />
          <path d={p.gBar} strokeWidth="2.2" />
          <path d={p.gSpur} strokeWidth="2.2" />
          <path d={p.vThick} strokeWidth="5.5" />
          <path d={p.vThin} strokeWidth="2" />
          <path d={p.serifL} strokeWidth="2" />
          <path d={p.serifR} strokeWidth="2" />
        </svg>
      </div>
    ),
    size,
  );
}
