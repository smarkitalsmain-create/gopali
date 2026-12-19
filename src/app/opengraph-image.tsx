import { renderOg, ogSize } from "@/lib/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.designation}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: `${site.designation} · Finance · Internal Audit`,
    title: "Curious about numbers. Even more curious about what they mean.",
    subtitle: site.name,
  });
}
