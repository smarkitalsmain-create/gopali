import type { Metadata } from "next";
import { about, values, editorialLines } from "@/content/profile";
import { PageHeader } from "@/components/layout/PageHeader";
import { SmartImage } from "@/components/ui/SmartImage";
import { ButtonLink } from "@/components/ui/Links";
import { Reveal } from "@/components/animations/Reveal";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utilities";
import { hasImage } from "@/lib/images";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "The story behind Gopali Verma: growing up in Bathinda, choosing Chartered Accountancy, learning internal audit from within and the interests that shape her.",
  path: "/about",
  type: "profile",
});


export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd([{ name: "About", path: "/about" }]))} />
      <PageHeader
        eyebrow="About"
        title={
          <>
            Behind the <em className="text-navy">professional.</em>
          </>
        }
        intro={about.opening}
      />

      <nav aria-label="Chapters" className="container-editorial -mt-6 mb-10 sm:-mt-10">
        <ol className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
          {about.chapters.map((c) => (
            <li key={c.number}>
              <a href={`#chapter-${c.number}`} className="group inline-flex min-h-11 items-center gap-2 text-muted hover:text-navy">
                <span className="font-serif text-navy italic">{c.number}</span>
                <span className="link-underline">{c.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {about.chapters.map((chapter, i) => {
        const flip = i % 2 === 1;
        const photo = chapter.imageKey && hasImage(chapter.imageKey) ? chapter.imageKey : undefined;
        return (
          <section
            key={chapter.number}
            id={`chapter-${chapter.number}`}
            aria-labelledby={`chapter-${chapter.number}-title`}
            className={cn("py-20 sm:py-28", i % 2 === 1 && "bg-mist")}
          >
            <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className={cn("lg:col-span-7", flip && "lg:order-2 lg:col-start-6")}>
                <p className="eyebrow text-navy">
                  Chapter {chapter.number} <span className="mx-2 text-brass">/</span> {chapter.kicker}
                </p>
                <div className="mt-6 flex items-start gap-6">
                  <span aria-hidden className="display hidden text-[7rem] leading-[0.75] text-brass sm:block">{chapter.number}</span>
                  <h2 id={`chapter-${chapter.number}-title`} className="display text-[clamp(2.3rem,5vw,4.25rem)] text-ink">
                    {chapter.title}
                  </h2>
                </div>
                <div className="prose-editorial mt-10 max-w-2xl">
                  {chapter.paragraphs.map((p) => (
                    <p key={p.slice(0, 30)}>{p}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={120} className={cn("lg:col-span-4", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9")}>
                {photo && (
                  <SmartImage
                    imageKey={photo}
                    sizes="(min-width: 1024px) 30vw, 90vw"
                    className={cn("aspect-[4/5] w-full max-w-sm", flip ? "lg:mt-16" : "lg:-mt-4")}
                  />
                )}
                {chapter.aside && (
                  <aside className={cn("border-t border-line-strong pt-5", photo ? "mt-8" : "lg:mt-24")}>
                    <p className="eyebrow text-muted">{chapter.aside.label}</p>
                    <ul className="mt-4 space-y-2.5">
                      {chapter.aside.items.map((item) => (
                        <li key={item} className="flex gap-3 font-serif text-lg text-ink">
                          <span aria-hidden className="mt-3.5 h-px w-4 shrink-0 bg-navy" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </aside>
                )}
                {!photo && !chapter.aside && (
                  <p className="font-serif text-3xl leading-snug text-navy italic lg:mt-24">{editorialLines.perspective}</p>
                )}
              </Reveal>
            </div>
          </section>
        );
      })}

      <QuoteBand line={editorialLines.learning} />

      <section aria-labelledby="values-title" className="py-24 sm:py-32">
        <div className="container-editorial">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-navy">What I value</p>
            <h2 id="values-title" className="display mt-6 text-[clamp(2.4rem,5vw,4.25rem)] text-ink">
              Six things I try to <em className="text-navy">practise.</em>
            </h2>
          </Reveal>
          <ol className="mt-16 grid gap-px border-y border-line-strong bg-line sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={i * 60}
                className="bg-paper py-10 sm:px-8"
              >
                <p className="font-serif text-sm text-navy italic">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-serif text-[2.2rem] leading-none text-ink">{v.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{v.description}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-16 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/experience">See my experience</ButtonLink>
            <ButtonLink href="/work" variant="secondary">Selected work</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
