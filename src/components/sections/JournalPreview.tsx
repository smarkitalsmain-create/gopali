import Link from "next/link";
import { getPublishedPosts } from "@/lib/journal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLink } from "@/components/ui/Links";
import { Reveal } from "@/components/animations/Reveal";
import { formatDate } from "@/lib/utilities";

/** Hidden automatically until at least one article is published. */
export async function JournalPreview() {
  const posts = (await getPublishedPosts()).slice(0, 3);
  if (!posts.length) return null;
  return (
    <section aria-labelledby="journal-preview-title" className="border-t border-line py-24 sm:py-32">
      <div className="container-editorial">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel number="06">Journal</SectionLabel>
            <h2 id="journal-preview-title" className="display mt-6 text-[clamp(2.4rem,5vw,4.25rem)] text-ink">
              Notes along <em className="text-navy">the way.</em>
            </h2>
          </div>
          <ArrowLink href="/journal">Read the journal</ArrowLink>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <Link href={`/journal/${p.slug}`} className="group block border-t border-line-strong pt-6">
                <p className="eyebrow text-navy">{p.category}</p>
                <h3 className="mt-3 font-serif text-2xl leading-snug text-ink group-hover:text-navy">{p.title}</h3>
                <p className="mt-3 text-sm text-muted">{formatDate(p.date)} · {p.readingMinutes} min read</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
