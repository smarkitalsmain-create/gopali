import type { Metadata } from "next";
import { Monogram } from "@/components/ui/Monogram";
import { ButtonLink } from "@/components/ui/Links";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85svh] items-center overflow-hidden pt-[var(--header-h)]">
      <Monogram decorative ring={false} className="pointer-events-none absolute -right-20 -bottom-24 w-[30rem] text-brass/50 sm:w-[42rem]" />
      <div className="container-editorial relative py-20">
        <p className="eyebrow text-navy">Error 404</p>
        <h1 className="display mt-6 text-[clamp(3rem,9vw,7.5rem)] text-ink">
          This page didn&apos;t <em className="text-navy">reconcile.</em>
        </h1>
        <p className="mt-8 max-w-lg text-lg text-muted">
          I checked the records twice. The page you are looking for isn&apos;t here, but there is plenty more worth exploring.
        </p>
        <p className="mt-4 font-serif text-2xl text-navy italic">Good work begins with asking better questions.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">Let&apos;s Connect</ButtonLink>
        </div>
      </div>
    </section>
  );
}
