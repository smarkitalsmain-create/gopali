import Link from "next/link";
import { getCaseStudies } from "@/lib/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLink } from "@/components/ui/Links";
import { Reveal } from "@/components/animations/Reveal";

/** Editorial index of case studies, styled like a magazine contents page. */
export function WorkPreview() {
  const studies = getCaseStudies().slice(0, 4);
  if (!studies.length) return null;
  return (
    <section aria-labelledby="work-preview-title" className="py-24 sm:py-32">
      <div className="container-editorial">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionLabel number="05">Selected work</SectionLabel>
            <h2 id="work-preview-title" className="display mt-6 text-[clamp(2.4rem,5vw,4.25rem)] text-ink">
              Every business has a story hidden in its <em className="text-navy">processes.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-muted">
              Anonymous accounts of internal audit engagements I contributed to during my articleship. No client names, no confidential findings, just the work and what it taught me.
            </p>
            <ArrowLink href="/work" className="mt-6">All case studies</ArrowLink>
          </Reveal>
        </div>

        <ol className="mt-16 border-t border-line-strong">
          {studies.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 60} className="border-b border-line">
              <Link href={`/work/${s.slug}`} className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-7 sm:grid-cols-[5rem_1fr_14rem_auto] sm:gap-8">
                <span className="font-serif text-lg text-navy italic">{s.number}</span>
                <span className="font-serif text-[clamp(1.5rem,3vw,2.4rem)] leading-tight text-ink transition-colors group-hover:text-navy">
                  {s.title}
                </span>
                <span className="hidden text-xs font-semibold tracking-[0.14em] text-muted uppercase sm:block">{s.category}</span>
                <span aria-hidden className="text-navy transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
