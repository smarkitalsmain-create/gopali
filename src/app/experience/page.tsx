import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { getEducation, getExperience } from "@/lib/content";
import { training } from "@/content/education";
import { PageHeader } from "@/components/layout/PageHeader";
import { SmartImage } from "@/components/ui/SmartImage";
import { ButtonLink } from "@/components/ui/Links";
import { Reveal } from "@/components/animations/Reveal";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/metadata";
import { formatDuration, formatMonth, monthsBetween } from "@/lib/utilities";

export const metadata: Metadata = pageMetadata({
  title: "Experience",
  description:
    "Gopali Verma's professional experience in internal audit and risk advisory, Chartered Accountancy articleship and education, from CA Foundation to CA Finalist.",
  path: "/experience",
});

export const revalidate = 86400;

export default function ExperiencePage() {
  const roles = getExperience();
  const education = getEducation();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd([{ name: "Experience", path: "/experience" }]))} />
      <PageHeader
        eyebrow="Professional experience"
        title={
          <>
            Learning the work, <em className="text-navy">from the inside.</em>
          </>
        }
        intro="My articleship has taken me from internal audit engagements across industries to a Chartered Accountancy practice. Here is where I have been, and what I did there."
      />

      <section aria-labelledby="roles-title" className="pb-24 sm:pb-32">
        <div className="container-editorial grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <h2 id="roles-title" className="eyebrow text-navy">Roles, newest first</h2>
              <SmartImage imageKey="officeCandid" sizes="(min-width: 1024px) 22vw, 90vw" className="mt-6 hidden aspect-[3/4] w-full lg:block" />
            </div>
          </div>

          <ol className="relative lg:col-span-9">
            {roles.map((role, i) => {
              const months = monthsBetween(role.startDate, role.endDate);
              const current = !role.endDate;
              return (
                <Reveal as="li" key={role.id} delay={i * 80} className="relative border-t border-line-strong pt-8 pb-14">
                  <div className="grid gap-6 md:grid-cols-[13rem_1fr] md:gap-10">
                    <div>
                      <p className="font-serif text-2xl text-navy italic">
                        {formatMonth(role.startDate)}
                        <span className="text-muted"> – </span>
                        {current ? "Present" : formatMonth(role.endDate!)}
                      </p>
                      <p className="mt-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase">{formatDuration(months)}</p>
                      {current && (
                        <p className="mt-4 inline-flex items-center gap-2 border border-navy/30 px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.14em] text-navy uppercase">
                          <span aria-hidden className="size-1.5 rounded-full bg-navy" /> Current
                        </p>
                      )}
                    </div>
                    <div>
                      <h3 className="display text-[clamp(2rem,4vw,3.25rem)] text-ink">{role.organisation}</h3>
                      <p className="mt-3 text-base font-semibold text-graphite">
                        {role.title}
                        {role.department && <span className="font-normal text-muted"> · {role.department}</span>}
                      </p>
                      {role.location && <p className="mt-1 text-sm text-muted">{role.location}</p>}
                      <p className="mt-6 max-w-2xl font-serif text-[1.4rem] leading-snug text-graphite">{role.summary}</p>

                      {role.industries && (
                        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Industry exposure">
                          {role.industries.map((ind) => (
                            <li key={ind} className="border border-line-strong px-3 py-1 text-xs text-graphite">{ind}</li>
                          ))}
                        </ul>
                      )}

                      <details className="group mt-8 border-y border-line">
                        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold tracking-[0.08em] text-navy uppercase [&::-webkit-details-marker]:hidden">
                          <span>{role.kind === "articleship" && role.responsibilities.length > 3 ? "Responsibilities" : "What this involves"}</span>
                          <Plus className="size-4 transition-transform duration-300 group-open:rotate-45" aria-hidden />
                        </summary>
                        <ul className="grid gap-x-10 gap-y-3 pb-8 sm:grid-cols-2">
                          {role.responsibilities.map((r) => (
                            <li key={r} className="flex gap-3 text-[0.9375rem] leading-relaxed text-graphite">
                              <span aria-hidden className="mt-3 h-px w-3 shrink-0 bg-navy" />
                              {r}
                            </li>
                          ))}
                        </ul>
                        {role.note && <p className="pb-6 text-sm text-muted italic">{role.note}</p>}
                      </details>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      <section aria-labelledby="education-title" className="on-dark bg-ink py-24 text-paper sm:py-32">
        <div className="container-editorial">
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-brass">Education and qualifications</p>
              <h2 id="education-title" className="display mt-6 text-[clamp(2.4rem,5.5vw,4.75rem)]">
                Discipline has always been part of <em className="text-brass">my journey.</em>
              </h2>
            </div>
            <p className="text-paper/80 lg:col-span-4 lg:col-start-9 lg:self-end">
              Currently a CA Finalist with the Institute of Chartered Accountants of India. Not yet a qualified Chartered Accountant.
            </p>
          </Reveal>

          <div className="mt-16 space-y-16">
            {education.map((edu) => (
              <Reveal key={edu.id} className="grid gap-8 border-t border-brass/25 pt-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="font-serif text-6xl text-brass/60 italic">{edu.shortName}</p>
                  <h3 className="mt-3 text-xs font-semibold tracking-[0.18em] text-paper uppercase">{edu.institution}</h3>
                  <p className="mt-3 font-serif text-2xl">{edu.qualification}</p>
                  {edu.status && <p className="mt-2 inline-block border border-brass/50 px-3 py-1 text-xs tracking-[0.14em] text-brass uppercase">{edu.status}</p>}
                  {edu.period && <p className="mt-2 text-sm text-paper/75">{edu.period}</p>}
                </div>
                {edu.results.length > 0 && (
                  <ol className={`grid gap-px bg-brass/20 sm:grid-cols-2 lg:col-span-8 ${edu.results.length >= 3 ? "lg:grid-cols-3" : ""}`}>
                    {edu.results.map((r) => (
                      <li key={r.id} className="bg-ink p-6 sm:p-7">
                        <p className="text-xs tracking-[0.14em] text-brass uppercase">{r.date}</p>
                        <p className="mt-3 font-serif text-2xl leading-tight">{r.title}</p>
                        {r.score && <p className="display mt-5 text-5xl text-brass">{r.score}</p>}
                        {r.highlight && <p className="mt-4 font-serif text-lg text-paper/90 italic">{r.highlight}</p>}
                        {r.details && (
                          <ul className="mt-3 space-y-1 text-sm text-paper/75">
                            {r.details.map((d) => <li key={d}>{d}</li>)}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ol>
                )}
              </Reveal>
            ))}

            <Reveal className="grid gap-8 border-t border-brass/25 pt-10 lg:grid-cols-12">
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase lg:col-span-4">Professional training</h3>
              <ul className="space-y-3 lg:col-span-8">
                {training.map((t) => (
                  <li key={t} className="font-serif text-2xl text-paper">{t}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-editorial flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/work">Selected work</ButtonLink>
          <ButtonLink href="/resume" variant="secondary">View résumé</ButtonLink>
        </div>
      </section>
    </>
  );
}
