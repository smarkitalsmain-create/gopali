import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseStudies, getCaseStudy } from "@/lib/content";
import { Monogram } from "@/components/ui/Monogram";
import { ButtonLink } from "@/components/ui/Links";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/animations/Reveal";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudies().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({
    title: study.title,
    description: `${study.category} case study. ${study.standfirst}`,
    path: `/work/${study.slug}`,
    type: "article",
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const all = getCaseStudies();
  const index = all.findIndex((s) => s.slug === study.slug);
  const prev = all[index - 1];
  const next = all[index + 1];

  const facts = [
    { label: "Industry", value: study.industry },
    { label: "Area of work", value: study.areaOfWork },
    { label: "Category", value: study.category },
    { label: "My role", value: "Article Assistant, engagement team" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([
            { name: "Selected Work", path: "/work" },
            { name: study.title, path: `/work/${study.slug}` },
          ]),
        )}
      />

      {/* Editorial cover */}
      <section className="on-dark relative overflow-hidden bg-ink pt-[calc(var(--header-h)+3rem)] pb-16 text-paper sm:pt-[calc(var(--header-h)+5rem)] sm:pb-24">
        <Monogram decorative ring={false} className="pointer-events-none absolute -right-24 -bottom-24 w-[34rem] text-brass/10" />
        <div className="container-editorial relative">
          <nav aria-label="Breadcrumb" className="hero-in">
            <ol className="flex flex-wrap items-center gap-2 text-xs tracking-[0.14em] text-brass uppercase">
              <li><Link href="/work" className="link-underline">Selected work</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-paper/70">Case study {study.number}</li>
            </ol>
          </nav>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <p className="hero-in eyebrow text-brass [animation-delay:80ms]">{study.category}</p>
              <h1 className="display hero-in mt-6 text-[clamp(2.75rem,7.5vw,6.75rem)] [animation-delay:150ms]">{study.title}</h1>
            </div>
            <p className="display hero-in text-[clamp(6rem,14vw,12rem)] leading-[0.8] text-brass/50 italic lg:col-span-3 lg:text-right [animation-delay:220ms]" aria-hidden>
              {study.number}
            </p>
          </div>
          <p className="hero-in mt-10 max-w-3xl font-serif text-[1.6rem] leading-snug text-paper/90 italic [animation-delay:300ms]">{study.standfirst}</p>
        </div>
      </section>

      {/* Overview facts */}
      <section aria-label="Engagement overview" className="border-b border-line">
        <dl className="container-editorial grid grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="border-line py-6 pr-4 odd:border-r lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0">
              <dt className="eyebrow text-navy">{f.label}</dt>
              <dd className="mt-2 font-serif text-lg text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <article className="py-20 sm:py-28">
        <div className="container-editorial grid gap-16 lg:grid-cols-12">
          <div className="space-y-20 lg:col-span-7">
            <Reveal as="section" aria-labelledby="context">
              <SectionLabel number="01">Business context</SectionLabel>
              <h2 id="context" className="sr-only">Business context</h2>
              <p className="mt-6 font-serif text-[1.45rem] leading-[1.5] text-graphite">{study.context}</p>
            </Reveal>

            {study.process && (
              <Reveal as="section" aria-labelledby="process">
                <SectionLabel number="02">The process</SectionLabel>
                <h2 id="process" className="mt-6 font-serif text-3xl text-ink">How the process flows</h2>
                <ol className="mt-8 grid gap-0 sm:grid-cols-5">
                  {study.process.map((step, i) => (
                    <li key={step.label} className="relative flex gap-4 pb-8 sm:block sm:pr-4 sm:pb-0">
                      {i < study.process!.length - 1 && (
                        <span aria-hidden className="absolute top-8 bottom-0 left-[15px] w-px bg-line-strong sm:top-[15px] sm:right-0 sm:bottom-auto sm:left-8 sm:h-px sm:w-auto" />
                      )}
                      <span className="relative z-10 flex size-8 shrink-0 items-center justify-center border border-navy bg-paper font-serif text-sm text-navy italic">
                        {i + 1}
                      </span>
                      <span className="block sm:mt-4">
                        <span className="block font-serif text-xl leading-tight text-ink">{step.label}</span>
                        <span className="mt-1 block text-sm leading-snug text-muted">{step.description}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}

            <Reveal as="section" aria-labelledby="contribution">
              <SectionLabel number={study.process ? "03" : "02"}>Personal contribution</SectionLabel>
              <h2 id="contribution" className="mt-6 font-serif text-3xl text-ink">What I did</h2>
              <ul className="mt-6 space-y-4">
                {study.contribution.map((c) => (
                  <li key={c} className="flex gap-4 text-[1.0625rem] leading-relaxed">
                    <span aria-hidden className="mt-3.5 h-px w-5 shrink-0 bg-navy" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="section" aria-labelledby="approach">
              <SectionLabel number={study.process ? "04" : "03"}>Approach</SectionLabel>
              <h2 id="approach" className="mt-6 font-serif text-3xl text-ink">How we went about it</h2>
              <p className="prose-editorial mt-6 text-muted">{study.approach}</p>
            </Reveal>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="space-y-10 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <div>
                <h2 className="eyebrow text-navy">Scope</h2>
                <ul className="mt-4 space-y-2 border-t border-line pt-4">
                  {study.scope.map((s) => <li key={s} className="font-serif text-lg text-ink">{s}</li>)}
                </ul>
              </div>
              {study.extra?.map((block) => (
                <div key={block.label}>
                  <h2 className="eyebrow text-navy">{block.label}</h2>
                  <ul className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                    {block.items.map((x) => <li key={x} className="border border-line-strong px-3 py-1 text-sm">{x}</li>)}
                  </ul>
                </div>
              ))}
              <div>
                <h2 className="eyebrow text-navy">Skills applied</h2>
                <ul className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                  {study.skills.map((s) => <li key={s} className="bg-mist px-3 py-1 text-sm">{s}</li>)}
                </ul>
              </div>
              <p className="text-xs leading-relaxed text-muted">
                Client identity, figures and findings are confidential and intentionally omitted. No outcomes are claimed.
              </p>
            </div>
          </aside>
        </div>
      </article>

      <section aria-labelledby="learning" className="on-dark bg-navy py-20 text-paper sm:py-28">
        <Reveal className="container-editorial grid gap-8 lg:grid-cols-12">
          <h2 id="learning" className="eyebrow text-brass lg:col-span-3">Key learning</h2>
          <p className="font-serif text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.2] italic lg:col-span-9">{study.learning}</p>
        </Reveal>
      </section>

      <nav aria-label="More case studies" className="border-b border-line">
        <div className="container-editorial grid sm:grid-cols-2">
          {prev ? (
            <Link href={`/work/${prev.slug}`} className="group border-line py-10 sm:border-r sm:pr-8">
              <span className="eyebrow text-muted">← Previous</span>
              <span className="mt-3 block font-serif text-2xl text-ink group-hover:text-navy">{prev.title}</span>
            </Link>
          ) : (
            <span className="hidden border-line sm:block sm:border-r" />
          )}
          {next ? (
            <Link href={`/work/${next.slug}`} className="group border-t border-line py-10 text-right sm:border-t-0 sm:pl-8">
              <span className="eyebrow text-muted">Next →</span>
              <span className="mt-3 block font-serif text-2xl text-ink group-hover:text-navy">{next.title}</span>
            </Link>
          ) : (
            <div className="flex items-center justify-end py-10">
              <ButtonLink href="/work" variant="secondary">All case studies</ButtonLink>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
