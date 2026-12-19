import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: `How ${site.name}'s website handles the information you share through the contact form.`,
  path: "/privacy",
});

const sections = [
  {
    title: "What this website collects",
    body: [
      "This is a personal website. It does not use advertising, tracking cookies or third-party analytics.",
      "If you use the contact form, I receive the name, email address, optional organisation, purpose and message you enter. Nothing else is collected through the form.",
    ],
  },
  {
    title: "How your message is handled",
    body: [
      "Form submissions are delivered to my inbox by Resend, an email delivery service. Your message is used only to read and reply to your enquiry. It is never sold, shared for marketing or added to a mailing list.",
      "To protect the form from abuse, the server briefly keeps a record of request timing linked to your network address. This is held in memory and discarded automatically.",
    ],
  },
  {
    title: "Hosting",
    body: [
      "The website is hosted on a third-party platform that may keep standard server logs, such as IP addresses and request times, for security and reliability.",
    ],
  },
  {
    title: "Your choices",
    body: [
      `You can ask me to delete any message you have sent by writing to ${site.contact.email}. If you prefer, you can contact me by email directly instead of using the form.`,
    ],
  },
  {
    title: "Confidentiality of professional work",
    body: [
      "Case studies on this website are anonymised. They do not name clients or disclose confidential findings, figures or documents.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Privacy policy" title={<>Privacy, <em className="text-navy">plainly.</em></>} intro="Last updated December 2026." />
      <div className="container-editorial pb-24">
        <div className="max-w-3xl space-y-12">
          {sections.map((s, i) => (
            <section key={s.title}>
              <h2 className="font-serif text-3xl text-ink">
                <span className="mr-3 text-lg text-navy italic">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="prose-editorial mt-4 text-muted">
                {s.body.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
