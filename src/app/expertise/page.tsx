import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { capabilityGroups, topSkills } from "@/content/expertise";
import { PageHeader } from "@/components/layout/PageHeader";
import { CapabilityExplorer } from "@/components/portfolio/CapabilityExplorer";
import { ButtonLink } from "@/components/ui/Links";
import { Reveal } from "@/components/animations/Reveal";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Expertise",
  description:
    "Gopali Verma's capabilities across internal audit and risk, finance and accounting, GST and taxation, business process improvement, data analysis and management.",
  path: "/expertise",
});

export default function ExpertisePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd([{ name: "Expertise", path: "/expertise" }]))} />
      <PageHeader
        eyebrow="Skills and capabilities"
        title={
          <>
            How I think. <em className="text-navy">What I do.</em>
          </>
        }
        intro="No percentages, no ratings. Just the areas I work in, what they mean and where I have practised them. Areas I am still developing are marked as such."
      />

      <section aria-labelledby="top-skills-title" className="pb-20 sm:pb-28">
        <div className="container-editorial">
          <h2 id="top-skills-title" className="eyebrow text-navy">Top skills on LinkedIn</h2>
          <ol className="mt-8 grid gap-px bg-line-strong md:grid-cols-3">
            {topSkills.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 80} className="bg-paper py-8 md:px-8 md:first:pl-0">
                <p className="font-serif text-sm text-navy italic">{String(i + 1).padStart(2, "0")}</p>
                <p className="display mt-3 text-[clamp(2.25rem,4vw,3.25rem)] text-ink">{s.name}</p>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{s.line}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="explorer-title" className="bg-mist py-20 sm:py-28">
        <div className="container-editorial">
          <h2 id="explorer-title" className="sr-only">Capability explorer</h2>
          <CapabilityExplorer groups={capabilityGroups} />
        </div>
      </section>

      <section aria-labelledby="index-title" className="py-20 sm:py-24">
        <div className="container-editorial">
          <details className="group border-y border-line-strong">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <h2 id="index-title" className="font-serif text-2xl text-ink sm:text-3xl">The complete index</h2>
              <Plus className="size-5 text-navy transition-transform duration-300 group-open:rotate-45" aria-hidden />
            </summary>
            <div className="grid gap-10 pt-4 pb-12 sm:grid-cols-2 lg:grid-cols-4">
              {capabilityGroups.map((g) => (
                <div key={g.id}>
                  <h3 className="eyebrow text-navy">
                    {g.number} {g.title}
                    {g.developing && <span className="mt-1 block font-normal tracking-normal text-muted normal-case">Developing</span>}
                  </h3>
                  <ul className="mt-4 space-y-1.5 text-sm text-graphite">
                    {g.items.map((it) => <li key={it.name}>{it.name}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </details>
          <div className="mt-14 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/work">See how I have applied them</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">Let&apos;s Connect</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
