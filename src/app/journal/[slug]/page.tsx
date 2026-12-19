import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPublishedPosts } from "@/lib/journal";
import { site } from "@/content/site";
import { ReadingProgress } from "@/components/portfolio/ReadingProgress";
import { ShareButton } from "@/components/ui/ShareButton";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utilities";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const loaded = await getPost(slug);
  if (!loaded) return {};
  const { post } = loaded;
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/journal/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    noIndex: !post.published,
  });
}

export default async function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const loaded = await getPost(slug);
  if (!loaded) notFound();
  const { Content, post } = loaded;

  const related = (await getPublishedPosts())
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/journal/${post.slug}`,
  };

  return (
    <>
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(articleLd)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: "Journal", path: "/journal" },
            { name: post.title, path: `/journal/${post.slug}` },
          ]),
        )}
      />
      <article className="pt-[calc(var(--header-h)+3.5rem)] pb-24 sm:pt-[calc(var(--header-h)+5rem)]">
        <header className="container-editorial max-w-4xl">
          <Link href="/journal" className="eyebrow link-underline text-navy">← Journal</Link>
          <p className="eyebrow mt-10 text-muted">{post.category}{!post.published && " · Draft preview"}</p>
          <h1 className="display mt-5 text-[clamp(2.5rem,6vw,4.75rem)] text-ink">{post.title}</h1>
          <p className="mt-6 font-serif text-2xl leading-snug text-graphite italic">{post.description}</p>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4 text-sm text-muted">
            <p>
              <span className="text-graphite">{site.name}</span> · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
            </p>
            <ShareButton title={post.title} text={post.description} />
          </div>
        </header>
        <div className="article-body container-editorial mt-12 max-w-[44rem]">
          <Content />
        </div>
      </article>

      {related.length > 0 && (
        <aside aria-labelledby="related-title" className="border-t border-line py-20">
          <div className="container-editorial">
            <h2 id="related-title" className="eyebrow text-navy">Related notes</h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/journal/${r.slug}`} className="group block border-t border-line-strong pt-5">
                    <span className="eyebrow block text-muted">{r.category}</span>
                    <span className="mt-2 block font-serif text-2xl leading-snug text-ink group-hover:text-navy">{r.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}
    </>
  );
}
