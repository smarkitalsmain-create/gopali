import { introduction } from "@/content/profile";
import { SmartImage } from "@/components/ui/SmartImage";
import { ArrowLink } from "@/components/ui/Links";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/animations/Reveal";
import { hasImage } from "@/lib/images";
import { cn } from "@/lib/utilities";

/** Magazine-style introduction with staggered text and image. */
export function Introduction() {
  const withPhoto = hasImage("aboutPortrait");
  return (
    <section id="introduction" aria-labelledby="intro-title" className="relative py-24 sm:py-32">
      <div className="container-editorial grid gap-14 lg:grid-cols-12 lg:gap-12">
        {withPhoto && (
        <Reveal className="lg:col-span-5 lg:pt-24">
          <div className="relative max-w-md">
            <SmartImage
              imageKey="aboutPortrait"
              sizes="(min-width: 1024px) 38vw, 90vw"
              className="aspect-[4/5] w-full"
            />
            <p className="mt-5 flex items-center gap-3 text-[0.6875rem] font-semibold tracking-[0.2em] text-muted uppercase">
              <span aria-hidden className="h-px w-8 bg-brass" />
              {introduction.note}
            </p>
          </div>
        </Reveal>
        )}

        <div className={cn(withPhoto ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-10")}>
          <Reveal>
            <SectionLabel number="01">{introduction.eyebrow}</SectionLabel>
            <h2 id="intro-title" className="display mt-6 text-[clamp(2.6rem,6vw,5.25rem)] text-ink">
              Numbers, processes and <em className="text-navy">the people behind them.</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-10">
            <p className="font-serif text-[1.55rem] leading-snug text-graphite first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-serif first-letter:text-[4.4rem] first-letter:leading-[0.8] first-letter:text-navy">
              {introduction.paragraphs[0]}
            </p>
          </Reveal>
          <Reveal delay={200} className="prose-editorial mt-8 grid gap-6 text-muted sm:grid-cols-2 sm:gap-10">
            {introduction.paragraphs.slice(1).map((p) => (
              <p key={p.slice(0, 24)} className="!mt-0">{p}</p>
            ))}
          </Reveal>
          <Reveal delay={260} className="mt-10">
            <ArrowLink href={introduction.link.href}>{introduction.link.label}</ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
