import type { Metadata } from "next";
import { site } from "@/content/site";
import { contactCopy } from "@/content/contact";
import { ContactForm } from "@/components/forms/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { SmartImage } from "@/components/ui/SmartImage";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Gopali Verma about professional opportunities, collaborations, networking, social initiatives or speaking.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd([{ name: "Contact", path: "/contact" }]))} />
      <section className="pt-[calc(var(--header-h)+3.5rem)] pb-24 sm:pt-[calc(var(--header-h)+5rem)] sm:pb-32">
        <div className="container-editorial grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow hero-in text-navy">Let&apos;s connect</p>
            <h1 className="display hero-in mt-6 text-[clamp(2.9rem,7vw,5.75rem)] text-ink [animation-delay:100ms]">
              Good conversations begin <em className="text-navy">somewhere.</em>
            </h1>
            <p className="hero-in mt-8 max-w-md text-lg leading-relaxed text-muted [animation-delay:200ms]">{contactCopy.intro}</p>

            {site.availability.show && (
              <p className="hero-in mt-8 inline-flex items-center gap-3 border border-line-strong px-4 py-2 text-sm text-graphite [animation-delay:260ms]">
                <span aria-hidden className="relative flex size-2">
                  <span className="absolute inline-flex size-full rounded-full bg-navy/40 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-2 rounded-full bg-navy" />
                </span>
                {site.availability.label}
              </p>
            )}

            <dl className="hero-in mt-12 space-y-6 border-t border-line-strong pt-8 [animation-delay:320ms]">
              <div>
                <dt className="eyebrow text-muted">Email</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-5">
                  <a href={`mailto:${site.contact.email}`} className="link-underline font-serif text-2xl break-all text-ink">{site.contact.email}</a>
                  <CopyEmail email={site.contact.email} />
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">LinkedIn</dt>
                <dd className="mt-1">
                  <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline font-serif text-2xl text-ink">
                    {site.contact.linkedinHandle}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <dt className="eyebrow text-muted">Based in</dt>
                  <dd className="mt-1 font-serif text-xl text-ink">{site.location.display}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-muted">Languages</dt>
                  <dd className="mt-1 font-serif text-xl text-ink">{site.languages.join(", ")}</dd>
                </div>
              </div>
              <div>
                <dt className="sr-only">Contact card</dt>
                <dd>
                  <a href="/download/contact-card" className="text-sm font-semibold text-navy underline underline-offset-4">
                    Download contact card (.vcf)
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <SmartImage imageKey="contactPortrait" sizes="(min-width: 1024px) 45vw, 90vw" className="mb-12 hidden aspect-[16/9] w-full lg:block" />
            <h2 className="sr-only">Send a message</h2>
            <ContactForm email={site.contact.email} />
            <p className="mt-8 text-sm text-muted">{contactCopy.responseNote}</p>
          </div>
        </div>
      </section>
    </>
  );
}
