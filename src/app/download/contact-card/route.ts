import { site } from "@/content/site";

export const dynamic = "force-static";

/** Downloadable vCard built from the central site configuration. */
export function GET() {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${site.lastName};${site.firstName};;;`,
    `FN:${site.name}`,
    `TITLE:${site.designation}`,
    `EMAIL;TYPE=INTERNET:${site.contact.email}`,
    `URL:${site.url}`,
    `X-SOCIALPROFILE;TYPE=linkedin:${site.contact.linkedin}`,
    `ADR;TYPE=WORK:;;;${site.location.city};${site.location.region};;${site.location.country}`,
    `NOTE:${site.signature}`,
    "END:VCARD",
  ];
  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${site.name.replace(/\s+/g, "-")}.vcf"`,
    },
  });
}
