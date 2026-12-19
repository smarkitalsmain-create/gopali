import { createElement } from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import { buildResume } from "@/lib/resume";
import { ResumeDocument } from "@/lib/resume-pdf";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const runtime = "nodejs";

/** PDF résumé generated at build time from the same structured content as /resume. */
export async function GET() {
  const element = createElement(ResumeDocument, { r: buildResume() });
  // @react-pdf expects a Document element; the component returns one.
  const buffer = await renderToBuffer(element as Parameters<typeof renderToBuffer>[0]);
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${site.resume.fileName}"`,
      "Cache-Control": "public, max-age=0, s-maxage=86400",
    },
  });
}
