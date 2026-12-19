import { renderOg, ogSize } from "@/lib/og";
import { getPost, getPublishedPosts } from "@/lib/journal";

export const alt = "Journal article by Gopali Verma";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getPublishedPosts()).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const loaded = await getPost(slug);
  return renderOg({ eyebrow: loaded ? `Journal · ${loaded.post.category}` : "Journal", title: loaded?.post.title ?? "Notes along the way" });
}
