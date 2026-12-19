import Link from "next/link";
import { site } from "@/content/site";
import { footerNav } from "@/content/navigation";
import { Monogram } from "@/components/ui/Monogram";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Year } from "@/components/ui/Year";

export function Footer() {
  return (
    <footer data-site-footer className="on-dark relative overflow-hidden bg-ink text-paper">
      <div className="container-editorial pt-20 pb-10 sm:pt-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-brass">Get in touch</p>
            <h2 className="display mt-6 text-[clamp(3.25rem,10vw,8.5rem)]">
              Let&apos;s stay
              <br />
              <em className="text-brass">connected.</em>
            </h2>
            <div className="mt-10 flex flex-col gap-3">
              <a
                href={`mailto:${site.contact.email}`}
                className="link-underline w-fit font-serif text-[clamp(1.35rem,3.2vw,2.25rem)] break-all text-paper sm:break-normal"
              >
                {site.contact.email}
              </a>
              <CopyEmail email={site.contact.email} light className="w-fit" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5 lg:pt-4">
            <div>
              <p className="eyebrow text-brass/80">Explore</p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {footerNav.slice(0, 5).map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-underline text-paper/85 hover:text-paper">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-brass/80">More</p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {footerNav.slice(5).map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-underline text-paper/85 hover:text-paper">{item.label}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/privacy" className="link-underline text-paper/85 hover:text-paper">Privacy</Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow text-brass/80">Elsewhere</p>
              <ul className="mt-5 space-y-2.5 text-sm">
                <li>
                  <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline text-paper/85 hover:text-paper">
                    LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <a href="/download/contact-card" className="link-underline text-paper/85 hover:text-paper">Save contact card</a>
                </li>
                <li className="text-paper/70">{site.location.display}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-8 border-t border-brass/20 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <Monogram className="size-14 text-brass" title={`${site.name} monogram`} />
            <div>
              <p className="font-serif text-2xl leading-none">{site.name}</p>
              <p className="mt-1.5 text-xs tracking-[0.2em] text-brass uppercase">{site.signature}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-paper/70">
            <p>
              © <Year initial={new Date().getFullYear()} /> {site.name}. All rights reserved.
            </p>
            <a href="#top" className="link-underline inline-flex min-h-11 items-center tracking-[0.14em] text-brass uppercase">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
