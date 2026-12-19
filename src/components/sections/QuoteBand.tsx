import { Reveal } from "@/components/animations/Reveal";

/** Full-width typographic interlude. Proposed copy, not a quotation. */
export function QuoteBand({ line, attribution }: { line: string; attribution?: string }) {
  return (
    <section aria-label="Interlude" className="on-dark bg-navy py-24 text-paper sm:py-32">
      <Reveal className="container-editorial">
        <p className="mx-auto max-w-5xl text-center font-serif text-[clamp(2rem,5vw,4.25rem)] leading-[1.08] italic">
          {line}
        </p>
        {attribution && <p className="eyebrow mt-8 text-center text-brass">{attribution}</p>}
      </Reveal>
    </section>
  );
}
