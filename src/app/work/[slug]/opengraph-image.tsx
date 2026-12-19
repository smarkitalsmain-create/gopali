import { renderOg, ogSize } from "@/lib/og";
import { getCaseStudies, getCaseStudy } from "@/lib/content";

export const alt = "Case study by Gopali Verma";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getCaseStudies().map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getCaseStudy(slug);
  return renderOg({ eyebrow: s ? `Case study ${s.number} · ${s.category}` : "Selected work", title: s?.title ?? "Selected work" });
}
