import { getAchievements } from "@/lib/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CountUp } from "@/components/animations/CountUp";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utilities";

/**
 * Typography-led highlights in a staggered editorial arrangement:
 * one oversized lead figure, then a ruled ledger of the rest.
 */
export function Highlights() {
  const items = getAchievements();
  const [lead, ...rest] = items;
  if (!lead) return null;

  return (
    <section aria-labelledby="highlights-title" className="bg-mist py-24 sm:py-32">
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionLabel number="02">Highlights</SectionLabel>
            <h2 id="highlights-title" className="display mt-6 text-[clamp(2.4rem,5vw,4.25rem)] text-ink">
              A record built <em className="text-navy">one habit</em> at a time.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              School results and attendance are self-reported. Everything else is documented in my academic and professional records.
            </p>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <div className="border-t border-line-strong pt-6">
              <p className="display text-[clamp(6rem,17vw,13rem)] leading-[0.85] text-navy">
                {lead.numeric !== undefined ? (
                  <CountUp to={lead.numeric} decimals={lead.decimals} suffix={lead.suffix} />
                ) : (
                  lead.value
                )}
              </p>
              <div className="mt-4 flex items-baseline justify-between gap-6">
                <p className="eyebrow text-graphite">{lead.label}</p>
                {lead.note && <p className="text-right font-serif text-lg text-muted italic">{lead.note}</p>}
              </div>
            </div>
          </Reveal>
        </div>

        <dl className="mt-20 grid grid-cols-2 border-t border-line-strong sm:grid-cols-3 lg:grid-cols-5">
          {rest.map((a, i) => (
            <Reveal
              key={a.id}
              delay={i * 70}
              className={cn(
                "flex flex-col justify-between gap-6 border-b border-line py-8 pr-4 lg:border-b-0 lg:border-r lg:px-5 lg:first:pl-0 lg:last:border-r-0",
                i % 2 === 1 && "lg:pt-16",
              )}
            >
              <dt className="order-2 text-[0.8125rem] leading-snug text-muted">
                {a.label}
                {a.note && <span className="mt-1 block font-serif text-base text-graphite italic">{a.note}</span>}
              </dt>
              <dd className={cn("display order-1 text-navy", a.value.length > 6 ? "text-[2.2rem] leading-none" : "text-[clamp(3rem,5vw,4.25rem)]")}>
                {a.value}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
