import { NextResponse, type NextRequest } from "next/server";
import { contactSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { isEmailConfigured, sendContactEmail } from "@/lib/email";

const MIN_FILL_MS = 2500;

function clientIp(req: NextRequest) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function json(status: number, body: Record<string, unknown>, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function POST(req: NextRequest) {
  // Same-origin requests only.
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) {
    return json(403, { ok: false, code: "forbidden", message: "This request is not allowed." });
  }

  const limit = rateLimit(clientIp(req));
  if (!limit.ok) {
    return json(
      429,
      { ok: false, code: "rate-limited", message: "Too many messages in a short time. Please try again a little later or email me directly." },
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return json(400, { ok: false, code: "invalid", message: "The form could not be read. Please try again." });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    // A filled honeypot means a bot. Respond quietly without sending anything.
    if (fieldErrors.website) return json(200, { ok: true, code: "accepted" });
    return json(422, { ok: false, code: "validation", message: "Please check the highlighted fields.", fieldErrors });
  }

  if (Date.now() - parsed.data.startedAt < MIN_FILL_MS) {
    return json(400, { ok: false, code: "too-fast", message: "That was quick. Please review your message and send it again." });
  }

  if (!isEmailConfigured()) {
    return json(503, {
      ok: false,
      code: "not-configured",
      message: "The contact form isn't connected to email yet. Please write to me directly instead.",
    });
  }

  const result = await sendContactEmail(parsed.data);
  if (!result.ok) {
    return json(502, {
      ok: false,
      code: "delivery-failed",
      message: "Your message could not be delivered just now. Please try again or email me directly.",
    });
  }

  return json(200, { ok: true, code: "sent" });
}
