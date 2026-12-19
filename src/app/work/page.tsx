import type { Metadata } from "next";
import { getCaseStudies } from "@/lib/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { WorkIndex } from "@/components/portfolio/WorkIndex";
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Selected Work",
  description:
    "Anonymous case studies from Gopali Verma's internal audit work: procurement controls, Order-to-Cash, hospitality operations, financial controls, SOPs and contracting.",
  path: "/work",
});

export default function WorkPage() {
  const items = getCaseStudies().map((s) => ({
    slug: s.slug,
    number: s.number,
    title: s.title,
    category: s.category,
    industries: s.industry.split(" / "),
    standfirst: s.standfirst,
  }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd([{ name: "Selected Work", path: "/work" }]))} />
      <PageHeader
        eyebrow="Selected work"
        title={
          <>
            Understanding businesses <em className="text-navy">from the inside.</em>
          </>
        }
        intro="These are accounts of engagements I contributed to as an Article Assistant in internal audit and risk advisory. Clients are not named, and no confidential findings or results are shared."
      />
      <section className="pb-24 sm:pb-32">
        <div className="container-editorial">
          <WorkIndex items={items} />
        </div>
      </section>
    </>
  );
}
