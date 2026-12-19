import type { Metadata } from "next";
import { getImpact } from "@/lib/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { SmartImage } from "@/components/ui/SmartImage";
import { ButtonLink } from "@/components/ui/Links";
import { Reveal } from "@/components/animations/Reveal";
import { hasImage } from "@/lib/images";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Social Impact",
  description:
    "Gopali Verma's involvement with Helping Souls and SEWA Group and community welfare initiatives.",
  path: "/impact",
});

export default function ImpactPage() {
  const entries = getImpact();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd([{ name: "Social Impact", path: "/impact" }]))} />
      <PageHeader
        eyebrow="Social impact"
        title={
          <>
            Making room for <em className="text-navy">what matters.</em>
          </>
        }
        intro="Alongside my professional training, I contribute to community welfare initiatives focused on children and people in need."
      />

      {hasImage("socialWork") && (
      <section className="pb-12">
        <div className="container-editorial">
          <Reveal>
            <SmartImage imageKey="socialWork" sizes="100vw" className="aspect-[16/9] w-full sm:aspect-[21/9]" />
          </Reveal>
          <p className="mt-4 text-xs text-muted">
            Photographs of community work will only include people who have given permission to appear.
          </p>
        </div>
      </section>
      )}

      <section aria-label="Associations" className="py-16 sm:py-24">
        <div className="container-editorial space-y-0">
          {entries.map((e, i) => (
            <Reveal key={e.id} as="article" delay={i * 80} className="grid gap-8 border-t border-line-strong py-14 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-serif text-sm text-navy italic">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4rem)] text-ink">{e.name}</h2>
                {e.role && <p className="mt-3 text-sm font-semibold tracking-[0.12em] text-muted uppercase">{e.role}</p>}
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="font-serif text-[1.5rem] leading-snug text-graphite">{e.description}</p>
                <h3 className="eyebrow mt-8 text-navy">Focus</h3>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {e.focus.map((f) => (
                    <li key={f} className="flex gap-3 text-[0.9375rem] text-graphite">
                      <span aria-hidden className="mt-3 h-px w-3 shrink-0 bg-navy" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container-editorial flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-xl font-serif text-2xl text-graphite">
            Working on a social initiative? I would be glad to hear about it.
          </p>
          <ButtonLink href="/contact">Get in touch</ButtonLink>
        </div>
      </section>
    </>
  );
}
