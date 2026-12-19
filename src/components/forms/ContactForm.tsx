"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/validation";
import { contactPurposes } from "@/content/contact";
import { cn } from "@/lib/utilities";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent" }
  | { state: "error"; message: string; fallback: boolean };

/** Timestamp helper kept outside render for the time-to-submit check. */
const timestamp = () => Date.now();

const fieldBase =
  "mt-2 block w-full border-0 border-b bg-transparent px-0 py-3 text-base text-graphite placeholder:text-muted/60 focus:ring-0 focus:outline-none transition-colors";

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", organisation: "", message: "", website: "", startedAt: 0 },
  });

  useEffect(() => {
    setValue("startedAt", timestamp());
  }, [setValue]);

  async function onSubmit(values: ContactInput) {
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
      };
      if (res.ok && data.ok) {
        setStatus({ state: "sent" });
        reset();
        setValue("startedAt", timestamp());
        return;
      }
      if (data.fieldErrors) {
        for (const [k, m] of Object.entries(data.fieldErrors)) {
          if (k in values) setError(k as keyof ContactInput, { message: m });
        }
      }
      setStatus({
        state: "error",
        message: data.message ?? "Something went wrong. Please try again or email me directly.",
        fallback: data.code !== "validation" && data.code !== "too-fast",
      });
    } catch {
      setStatus({ state: "error", message: "You appear to be offline. Please try again or email me directly.", fallback: true });
    }
  }

  if (status.state === "sent") {
    return (
      <div role="status" className="border border-line-strong bg-mist p-8 sm:p-12">
        <p className="eyebrow text-navy">Message sent</p>
        <p className="mt-4 font-serif text-4xl leading-tight text-ink">Thank you for writing.</p>
        <p className="mt-4 text-muted">Your message has reached my inbox. I&apos;ll reply to the email address you shared.</p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-8 min-h-11 text-sm font-semibold text-navy underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  const err = (key: keyof ContactInput) => errors[key]?.message;
  const border = (key: keyof ContactInput) => (errors[key] ? "border-navy" : "border-line-strong focus:border-navy");

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-describedby="form-note" className="space-y-9">
      <div className="grid gap-9 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="eyebrow text-graphite">Full name</label>
          <input id="name" autoComplete="name" className={cn(fieldBase, border("name"))} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} {...register("name")} />
          {err("name") && <p id="name-error" className="mt-2 text-sm text-navy">{err("name")}</p>}
        </div>
        <div>
          <label htmlFor="email" className="eyebrow text-graphite">Email address</label>
          <input id="email" type="email" autoComplete="email" inputMode="email" className={cn(fieldBase, border("email"))} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />
          {err("email") && <p id="email-error" className="mt-2 text-sm text-navy">{err("email")}</p>}
        </div>
      </div>

      <div className="grid gap-9 sm:grid-cols-2">
        <div>
          <label htmlFor="organisation" className="eyebrow text-graphite">
            Organisation <span className="font-normal tracking-normal text-muted normal-case">(optional)</span>
          </label>
          <input id="organisation" autoComplete="organization" className={cn(fieldBase, border("organisation"))} aria-invalid={!!errors.organisation} aria-describedby={errors.organisation ? "organisation-error" : undefined} {...register("organisation")} />
          {err("organisation") && <p id="organisation-error" className="mt-2 text-sm text-navy">{err("organisation")}</p>}
        </div>
        <div>
          <label htmlFor="purpose" className="eyebrow text-graphite">Purpose of contact</label>
          <select id="purpose" defaultValue="" className={cn(fieldBase, border("purpose"), "cursor-pointer")} aria-invalid={!!errors.purpose} aria-describedby={errors.purpose ? "purpose-error" : undefined} {...register("purpose")}>
            <option value="" disabled>Choose one</option>
            {contactPurposes.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          {err("purpose") && <p id="purpose-error" className="mt-2 text-sm text-navy">{err("purpose")}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="eyebrow text-graphite">Message</label>
        <textarea id="message" rows={6} className={cn(fieldBase, border("message"), "resize-y")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} {...register("message")} />
        {err("message") && <p id="message-error" className="mt-2 text-sm text-navy">{err("message")}</p>}
      </div>

      {/* Honeypot: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <input type="hidden" {...register("startedAt", { valueAsNumber: true })} />

      <div aria-live="assertive">
        {status.state === "error" && (
          <div role="alert" className="border-l-2 border-navy bg-mist p-5 text-sm text-graphite">
            <p>{status.message}</p>
            {status.fallback && (
              <p className="mt-2">
                Email: <a className="font-semibold text-navy underline underline-offset-4" href={`mailto:${email}`}>{email}</a>
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="max-w-sm text-xs leading-relaxed text-muted">
          Your details are used only to reply to you. See the <a href="/privacy" className="underline underline-offset-2">privacy policy</a>.
        </p>
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="group inline-flex min-h-12 items-center justify-center gap-3 border border-navy bg-navy px-8 text-[0.8125rem] font-semibold tracking-[0.08em] text-paper uppercase transition-colors hover:bg-ink disabled:cursor-wait disabled:opacity-70"
        >
          {status.state === "sending" ? (
            <>
              <span aria-hidden className="size-4 animate-spin rounded-full border border-paper/40 border-t-paper" />
              Sending
            </>
          ) : (
            <>
              Send message <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
