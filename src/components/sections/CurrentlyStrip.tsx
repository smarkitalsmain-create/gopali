import { getCurrentRole, getExperience } from "@/lib/content";
import { formatDuration, formatMonth, monthsBetween } from "@/lib/utilities";
import { site } from "@/content/site";

/**
 * "Currently" ledger. Durations are calculated from dates in
 * src/content/experience.ts, never hard-coded.
 */
export function CurrentlyStrip() {
  const current = getCurrentRole();
  const articleship = getExperience().filter((e) => e.kind === "articleship");
  const firstStart = articleship.map((e) => e.startDate).sort()[0];
  // Continuous articleship from the first start date until today.
  const totalMonths = firstStart ? monthsBetween(firstStart, null) : 0;

  return (
    <section aria-label="Currently" className="border-y border-line bg-paper">
      <div className="container-editorial grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="py-6 sm:pr-8">
          <p className="eyebrow text-navy">Currently</p>
          <p className="mt-2 font-serif text-xl text-ink">
            {current ? `${current.title}, ${current.organisation}` : site.designation}
          </p>
        </div>
        <div className="py-6 sm:px-8">
          <p className="eyebrow text-navy">Qualification</p>
          <p className="mt-2 font-serif text-xl text-ink">{site.designation}, ICAI</p>
        </div>
        {firstStart && (
          <div className="py-6 sm:pl-8">
            <p className="eyebrow text-navy">Practical training</p>
            <p className="mt-2 font-serif text-xl text-ink">
              {formatDuration(totalMonths)} <span className="text-base text-muted italic">since {formatMonth(firstStart)}</span>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
