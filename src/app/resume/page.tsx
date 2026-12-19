import type { Metadata } from "next";
import { Download } from "lucide-react";
import { site } from "@/content/site";
import { buildResume } from "@/lib/resume";
import { PrintButton } from "@/components/ui/PrintButton";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Résumé",
  description: "Gopali Verma's professional résumé: CA Finalist with internal audit and risk advisory experience, education, skills and achievements.",
  path: "/resume",
});

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 border-b border-brass pb-1.5 text-[0.6875rem] font-bold tracking-[0.2em] text-navy uppercase">{children}</h2>;
}

export default function ResumePage() {
  const r = buildResume();
  const pdfHref = site.resume.manualPdf ?? site.resume.generatedPdfRoute;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd([{ name: "Résumé", path: "/resume" }]))} />
      <div className="no-print container-editorial pt-[calc(var(--header-h)+3rem)] pb-10 sm:pt-[calc(var(--header-h)+4rem)]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-navy">Professional profile</p>
            <p className="display mt-4 text-[clamp(2.5rem,6vw,4.5rem)] text-ink" aria-hidden>Résumé</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={pdfHref}
              download={site.resume.fileName}
              className="inline-flex min-h-12 items-center justify-center gap-3 border border-navy bg-navy px-6 text-[0.8125rem] font-semibold tracking-[0.08em] text-paper uppercase transition-colors hover:bg-ink"
            >
              <Download className="size-4" aria-hidden />
              Download PDF
            </a>
            <PrintButton />
          </div>
        </div>
      </div>

      <div className="container-editorial pb-24">
        <article className="print-page mx-auto max-w-[210mm] bg-white px-6 py-10 text-[0.9375rem] leading-relaxed shadow-[0_30px_80px_-50px_rgba(14,26,43,0.45)] sm:px-14 sm:py-14 print:text-[9.5pt]">
          <header>
            <h1 className="font-serif text-[2.75rem] leading-none text-ink print:text-[26pt]">{r.name}</h1>
            <p className="mt-2 text-[0.6875rem] font-semibold tracking-[0.2em] text-navy uppercase">
              {r.designation} · Finance · Internal Audit · Business Operations
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
              <li>{r.location}</li>
              <li><a href={`mailto:${r.email}`}>{r.email}</a></li>
              <li><a href={site.contact.linkedin}>{r.linkedin}</a></li>
              <li>{r.website}</li>
            </ul>
          </header>

          <section className="mt-8 print-avoid-break">
            <H2>Professional summary</H2>
            <p>{r.summary}</p>
          </section>

          <section className="mt-7">
            <H2>Experience</H2>
            {r.experience.map((e) => (
              <div key={e.organisation} className="print-avoid-break mb-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-serif text-xl text-ink">{e.organisation}</h3>
                  <p className="text-sm text-muted">{e.period}</p>
                </div>
                <p className="text-sm font-semibold">
                  {e.title}
                  {e.department && `, ${e.department}`}
                  {e.location && <span className="font-normal text-muted"> · {e.location}</span>}
                </p>
                <ul className="mt-2 list-disc space-y-0.5 pl-5 text-sm marker:text-navy sm:columns-2 sm:gap-8">
                  {e.bullets.map((b) => <li key={b} className="break-inside-avoid">{b}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section className="mt-7 print-avoid-break">
            <H2>Audit experience</H2>
            <ul className="space-y-1 text-sm">
              {r.auditExperience.map((a) => (
                <li key={a.title}><strong className="font-semibold text-ink">{a.title}.</strong> <span className="text-muted">{a.line}</span></li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted italic">Client names are confidential and intentionally omitted.</p>
          </section>

          <section className="mt-7">
            <H2>Education and qualifications</H2>
            {r.education.map((ed) => (
              <div key={ed.institution} className="print-avoid-break mb-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold text-ink">{ed.institution}</h3>
                  <p className="text-sm text-muted">{ed.status ?? ed.period}</p>
                </div>
                <p className="text-sm">{ed.qualification}{ed.status && ed.period ? `, ${ed.period}` : ""}</p>
                {ed.results.length > 0 && (
                  <ul className="mt-1 space-y-0.5 text-sm text-muted">
                    {ed.results.map((res) => (
                      <li key={res.title}>
                        {res.title}, {res.date}{res.score && `: ${res.score}`}{res.note && `. ${res.note}`}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <p className="text-sm"><strong className="font-semibold">Training:</strong> {r.training.join("; ")}</p>
          </section>

          <section className="mt-7 print-avoid-break">
            <H2>Skills</H2>
            <p className="text-sm"><strong className="font-semibold text-ink">Top skills:</strong> {r.topSkills.join(", ")}</p>
            <dl className="mt-1 space-y-0.5 text-sm">
              {r.skills.map((g) => (
                <div key={g.group}>
                  <dt className="inline font-semibold">{g.group}: </dt>
                  <dd className="inline text-muted">{g.items.join(", ")}</dd>
                </div>
              ))}
              <div>
                <dt className="inline font-semibold">Developing: </dt>
                <dd className="inline text-muted">{r.developing.join(", ")}</dd>
              </div>
            </dl>
          </section>

          <div className="mt-7 grid gap-7 sm:grid-cols-2 print:grid-cols-2">
            <section className="print-avoid-break">
              <H2>Achievements</H2>
              <ul className="list-disc space-y-0.5 pl-5 text-sm marker:text-navy">{r.achievements.map((a) => <li key={a}>{a}</li>)}</ul>
            </section>
            <section className="print-avoid-break">
              <H2>Social involvement</H2>
              <ul className="list-disc space-y-0.5 pl-5 text-sm marker:text-navy">{r.social.map((a) => <li key={a}>{a}</li>)}</ul>
            </section>
            <section className="print-avoid-break">
              <H2>Languages</H2>
              <p className="text-sm">{r.languages.join(", ")}</p>
            </section>
          </div>
        </article>
      </div>
    </>
  );
}
