import "server-only";
import { Resend } from "resend";
import type { ContactInput } from "./validation";

export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL && process.env.FROM_EMAIL);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type SendResult = { ok: true } | { ok: false; reason: "not-configured" | "delivery-failed" };

export async function sendContactEmail(data: ContactInput): Promise<SendResult> {
  if (!isEmailConfigured()) return { ok: false, reason: "not-configured" };

  const resend = new Resend(process.env.RESEND_API_KEY);
  const org = data.organisation ? escapeHtml(data.organisation) : "Not provided";

  const html = `
    <div style="font-family:Georgia,serif;color:#1F2328;max-width:560px">
      <p style="font:600 11px/1 Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#1B365D">New message from your website</p>
      <h1 style="font-weight:400;font-size:26px;margin:12px 0 20px">${escapeHtml(data.purpose)}</h1>
      <table style="font:14px/1.6 Arial,sans-serif;border-collapse:collapse">
        <tr><td style="padding:4px 16px 4px 0;color:#4B5563">Name</td><td>${escapeHtml(data.name)}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#4B5563">Email</td><td>${escapeHtml(data.email)}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#4B5563">Organisation</td><td>${org}</td></tr>
      </table>
      <hr style="border:0;border-top:1px solid #C2A36E;margin:20px 0">
      <p style="font:15px/1.7 Arial,sans-serif;white-space:pre-wrap">${escapeHtml(data.message)}</p>
    </div>`;

  const text = [
    `Purpose: ${data.purpose}`,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Organisation: ${data.organisation || "Not provided"}`,
    "",
    data.message,
  ].join("\n");

  try {
    const { error } = await resend.emails.send({
      from: process.env.FROM_EMAIL!,
      to: [process.env.CONTACT_EMAIL!],
      replyTo: data.email,
      subject: `Website enquiry: ${data.purpose} from ${data.name}`,
      html,
      text,
    });
    if (error) {
      console.error("[contact] Resend error:", error.name);
      return { ok: false, reason: "delivery-failed" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[contact] Delivery failed:", err instanceof Error ? err.message : "unknown");
    return { ok: false, reason: "delivery-failed" };
  }
}
