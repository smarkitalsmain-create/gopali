import { MapPin } from "lucide-react";
import { site } from "@/content/site";
import { hero } from "@/content/profile";
import { ButtonLink } from "@/components/ui/Links";
import { SmartImage } from "@/components/ui/SmartImage";
import { Parallax } from "@/components/animations/Parallax";

/**
 * Asymmetrical split-screen hero. On mobile the order is:
 * name and headline, calls to action, portrait, supporting copy.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-name"
      className="relative overflow-hidden pt-[calc(var(--header-h)+1.5rem)] pb-16 lg:flex lg:min-h-[100svh] lg:items-center lg:pt-[var(--header-h)] lg:pb-10"
    >
      <div
        className="container-editorial grid grid-cols-1 gap-x-12 gap-y-8 [grid-template-areas:'top'_'cta'_'portrait'_'para'] lg:grid-cols-12 lg:[grid-template-areas:'top_top_top_top_top_top_top_portrait_portrait_portrait_portrait_portrait'_'para_para_para_para_para_para_para_portrait_portrait_portrait_portrait_portrait'_'cta_cta_cta_cta_cta_cta_cta_portrait_portrait_portrait_portrait_portrait']"
      >
        <div className="min-w-0 [grid-area:top] lg:self-end">
          <p className="eyebrow hero-in text-navy">{hero.greeting}</p>
          <h1 id="hero-name" className="display hero-in mt-4 text-[clamp(4.25rem,15vw,9.75rem)] text-ink [animation-delay:80ms] lg:text-[clamp(5rem,8.6vw,9.75rem)]">
            {site.firstName}{" "}
            <br />
            <span className="italic">{site.lastName}</span>
            <span className="text-navy">.</span>
          </h1>
          <p className="hero-in mt-6 flex flex-wrap gap-x-2.5 gap-y-1 text-[0.75rem] font-semibold tracking-[0.18em] text-muted uppercase [animation-delay:160ms] sm:text-[0.8125rem]">
            <span className="whitespace-nowrap">{site.designation}</span>
            {site.disciplines.map((d) => (
              <span key={d} className="whitespace-nowrap">
                <span className="mr-2.5 text-navy" aria-hidden>•</span>
                {d}
              </span>
            ))}
          </p>
          <p className="hero-in mt-8 max-w-xl font-serif text-[clamp(1.6rem,3.2vw,2.35rem)] leading-[1.15] text-graphite [animation-delay:240ms]">
            {hero.headline[0]}
            <br />
            <em className="text-navy">{hero.headline[1]}</em>
          </p>
        </div>

        <p className="hero-in max-w-lg text-base leading-relaxed text-muted [grid-area:para] [animation-delay:320ms] sm:text-[1.0625rem]">
          {hero.intro}
        </p>

        <div className="hero-in [grid-area:cta] [animation-delay:400ms]">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
          <p className="mt-6 hidden items-center gap-2 text-sm text-muted lg:flex">
            <MapPin className="size-4 text-navy" aria-hidden />
            {site.location.display}
          </p>
        </div>

        <div className="relative [grid-area:portrait] lg:self-center lg:pl-6">
          <div className="relative mx-auto max-w-[30rem] lg:max-w-none">
            <div aria-hidden className="absolute -top-4 -right-4 bottom-10 left-10 border border-brass lg:-top-6 lg:-right-6" />
            <Parallax amount={24} className="image-unveil relative aspect-[4/5] overflow-hidden bg-ink max-lg:max-h-[68svh] max-lg:w-full">
              <SmartImage
                imageKey="heroPortrait"
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="absolute inset-x-0 -top-[4%] h-[108%]"
              />
            </Parallax>
            <p className="mt-5 flex items-center gap-3 text-[0.6875rem] font-semibold tracking-[0.2em] text-muted uppercase">
              <span aria-hidden className="h-px w-8 bg-brass" />
              {hero.annotation}
            </p>
            <p className="vertical-caption eyebrow absolute top-0 -right-10 hidden text-[0.625rem] text-muted xl:block">
              {hero.verticalCaption}
            </p>
          </div>
          <p className="mt-12 flex items-center gap-2 text-sm text-muted lg:hidden">
            <MapPin className="size-4 text-navy" aria-hidden />
            {site.location.display}
          </p>
        </div>
      </div>

      <a
        href="#introduction"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.625rem] font-semibold tracking-[0.3em] text-muted uppercase lg:flex"
      >
        <span>Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="scroll-cue absolute inset-0 bg-navy" />
        </span>
        <span className="sr-only">to the introduction</span>
      </a>
    </section>
  );
}
