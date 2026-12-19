import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts, journalCategories } from "@/lib/journal";
import { PageHeader } from "@/components/layout/PageHeader";
import { JournalList } from "@/components/portfolio/JournalList";
import { Monogram } from "@/components/ui/Monogram";
import { ArrowLink } from "@/components/ui/Links";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utilities";

export const metadata: Metadata = pageMetadata({
  title: "Journal",
  description: "Notes by Gopali Verma on finance, risk and audit, business, leadership and personal growth.",
  path: "/journal",
});

export default async function JournalPage() {
  const posts = await getPublishedPosts();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.slug !== featured?.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd([{ name: "Journal", path: "/journal" }]))} />
      <PageHeader
        eyebrow="Journal"
        title={
          <>
            Notes along <em className="text-navy">the way.</em>
          </>
        }
        intro="Short reflections on finance, audit, business and the things I am learning as I go."
      />

      <section className="pb-24 sm:pb-32">
        <div className="container-editorial">
          {!featured ? (
            <div className="relative overflow-hidden border border-line-strong bg-mist px-8 py-20 text-center sm:py-28">
              <Monogram decorative ring={false} className="pointer-events-none absolute -right-10 -bottom-16 w-72 text-brass/40" />
              <p className="eyebrow text-navy">Coming soon</p>
              <p className="mx-auto mt-6 max-w-2xl font-serif text-[clamp(1.9rem,4vw,3rem)] leading-tight text-ink">
                Thoughts in progress. I&apos;ll be sharing them here soon.
              </p>
              <div className="mt-10 flex justify-center">
                <ArrowLink href="/about">Meanwhile, read my story</ArrowLink>
              </div>
            </div>
          ) : (
            <>
              <Link href={`/journal/${featured.slug}`} className="group on-dark relative block overflow-hidden bg-ink p-8 text-paper sm:p-14">
                <p className="eyebrow text-brass">Featured · {featured.category}</p>
                <h2 className="display mt-6 max-w-4xl text-[clamp(2.2rem,5vw,4.5rem)]">
                  <span className="link-underline">{featured.title}</span>
                </h2>
                <p className="mt-6 max-w-2xl text-paper/80">{featured.description}</p>
                <p className="mt-8 text-sm text-brass">
                  {formatDate(featured.date)} · {featured.readingMinutes} min read
                </p>
              </Link>
              {rest.length > 0 && (
                <div className="mt-20">
                  <JournalList
                    categories={journalCategories}
                    posts={rest.map((p) => ({
                      slug: p.slug,
                      title: p.title,
                      description: p.description,
                      category: p.category,
                      dateLabel: formatDate(p.date),
                      readingMinutes: p.readingMinutes,
                    }))}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
