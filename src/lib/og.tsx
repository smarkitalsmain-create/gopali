import { ImageResponse } from "next/og";
import { MONOGRAM_PATHS } from "@/components/ui/Monogram";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

async function loadSerif(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500&display=swap",
      { cache: "force-cache" },
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url, { cache: "force-cache" }).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

function MonogramSvg({ size, color }: { size: number; color: string }) {
  const p = MONOGRAM_PATHS;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color} strokeLinecap="round">
      <path d={p.ring} strokeWidth="1" />
      <path d={p.g} strokeWidth="4.2" />
      <path d={p.gBar} strokeWidth="1.4" />
      <path d={p.gSpur} strokeWidth="1.4" />
      <path d={p.vThick} strokeWidth="4.2" />
      <path d={p.vThin} strokeWidth="1.2" />
      <path d={p.serifL} strokeWidth="1.2" />
      <path d={p.serifR} strokeWidth="1.2" />
    </svg>
  );
}

/** Branded social preview image used across routes. */
export async function renderOg({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  const serif = await loadSerif();
  const fontFamily = serif ? "Cormorant" : "serif";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0E1A2B",
          color: "#FFFFFF",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 24, left: 24, right: 24, bottom: 24, border: "1px solid rgba(194,163,110,0.35)", display: "flex" }} />
        <div style={{ position: "absolute", right: -60, bottom: -80, display: "flex", opacity: 0.14 }}>
          <MonogramSvg size={520} color="#C2A36E" />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <MonogramSvg size={72} color="#C2A36E" />
          <div style={{ fontSize: 18, letterSpacing: 6, textTransform: "uppercase", color: "#C2A36E" }}>{eyebrow}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <div style={{ fontFamily, fontStyle: serif ? "italic" : "normal", fontSize: title.length > 48 ? 62 : 82, lineHeight: 1.04, color: "#FFFFFF" }}>
            {title}
          </div>
          {subtitle && <div style={{ marginTop: 24, fontSize: 26, color: "rgba(255,255,255,0.74)" }}>{subtitle}</div>}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, letterSpacing: 4, textTransform: "uppercase", color: "#C2A36E" }}>
          <span>{site.name}</span>
          <span>{site.signature}</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: serif ? [{ name: "Cormorant", data: serif, style: "italic", weight: 500 }] : undefined },
  );
}
