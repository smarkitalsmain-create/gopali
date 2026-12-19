import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { CurrentlyStrip } from "@/components/sections/CurrentlyStrip";
import { Highlights } from "@/components/sections/Highlights";
import { HomeIdentity } from "@/components/sections/HomeIdentity";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { WorkPreview } from "@/components/sections/WorkPreview";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { JournalPreview } from "@/components/sections/JournalPreview";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Links";
import { Reveal } from "@/components/animations/Reveal";
import { getCurrentRole, getTimeline } from "@/lib/content";
import { editorialLines } from "@/content/profile";
import { jsonLdScript, pageMetadata, personJsonLd } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ path: "/", type: "profile" });

// Refresh daily so date-based figures (e.g. training duration) stay current.
export const revalidate = 86400;

export default function HomePage() {
  const timeline = getTimeline().map(({ id, date, title, detail, category, sortDate }) => ({
    id,
    date,
    title,
    detail,
    category,
    year: sortDate.slice(0, 4),
  }));
  const current = getCurrentRole();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(personJsonLd(current?.organisation))} />
      <Hero />
      <CurrentlyStrip />
      <Introduction />
      <Highlights />
      <HomeIdentity />

      <section aria-labelledby="journey-title" className="py-24 sm:py-32">
        <div className="container-editorial">
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionLabel number="04">The journey so far</SectionLabel>
              <h2 id="journey-title" className="display mt-6 text-[clamp(2.4rem,5vw,4.25rem)] text-ink">
                Growing, learning and figuring things out <em className="text-navy">along the way.</em>
              </h2>
            </Reveal>
          </div>
          <div className="mt-12">
            <JourneyTimeline items={timeline} />
          </div>
        </div>
      </section>

      <QuoteBand line={editorialLines.perspective} />
      <WorkPreview />
      <JournalPreview />

      <section aria-labelledby="closing-title" className="border-t border-line py-24 sm:py-28">
        <Reveal className="container-editorial grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 id="closing-title" className="display text-[clamp(2.4rem,5.5vw,4.75rem)] text-ink lg:col-span-8">
            {editorialLines.questions.replace("questions.", "")}
            <em className="text-navy">questions.</em>
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <ButtonLink href="/contact">Let&apos;s Connect</ButtonLink>
            <ButtonLink href="/resume" variant="secondary">Résumé</ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
