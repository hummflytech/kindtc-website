"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { type ContactState, sendContact } from "./actions";
import { INTERESTS } from "./interests";

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const params = useSearchParams();
  const [state, action, pending] = useActionState(sendContact, initial);
  // When the form became interactive; sent with each submission so the server can filter instant bot posts.
  // Kept in a ref (not a hidden input) because React resets form fields after every action.
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);
  const submit = (formData: FormData) => {
    formData.set("started_at", String(mountedAt.current));
    return action(formData);
  };

  const presetInterest = params.get("interest") ?? "";
  const presetSubject = params.get("subject") ?? "";
  const v = state.values ?? {};
  const err = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-start rounded-3xl border border-line bg-white p-10">
        <CheckCircle2 className="size-12 text-brand" aria-hidden />
        <h2 className="mt-6 text-3xl font-semibold">Message sent</h2>
        <p className="mt-3 text-lg text-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={submit} noValidate className="rounded-3xl border border-line bg-white p-6 sm:p-10">
      <h2 className="text-3xl font-semibold">Send us a message</h2>
      <p className="mt-2 text-muted">Fields marked * are required.</p>

      {state.status === "error" && state.message && (
        <p role="alert" data-form-alert className="mt-6 rounded-xl bg-coral-50 px-4 py-3 text-sm font-medium text-coral-700">
          {state.message}
        </p>
      )}

      <fieldset className="mt-8">
        <legend className="text-sm font-semibold">I&apos;m interested in *</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {INTERESTS.map((i) => (
            <label key={i} className="cursor-pointer">
              <input
                type="radio"
                name="interest"
                value={i}
                defaultChecked={(v.interest || presetInterest || "Import") === i}
                className="peer sr-only"
              />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm font-medium transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand hover:border-ink">
                {i}
              </span>
            </label>
          ))}
        </div>
        {err.interest && <p className="mt-2 text-sm text-coral-700">{err.interest}</p>}
      </fieldset>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" required autoComplete="name" defaultValue={v.name} error={err.name} />
        <Field label="Email" name="email" type="email" required autoComplete="email" defaultValue={v.email} error={err.email} />
        <Field label="Phone / WhatsApp" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} error={err.phone} />
        <Field label="Company" name="company" autoComplete="organization" defaultValue={v.company} error={err.company} />
        <div className="sm:col-span-2">
          <Field label="Subject" name="subject" defaultValue={v.subject ?? presetSubject} error={err.subject} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-sm font-semibold">Message *</label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            defaultValue={v.message}
            aria-invalid={!!err.message}
            aria-describedby={err.message ? "message-error" : undefined}
            placeholder="Quantities, specifications, timeline, delivery location…"
            className="mt-2 block w-full rounded-xl border border-line bg-sand px-4 py-3 transition outline-none focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10 aria-invalid:border-coral"
          />
          {err.message && <p id="message-error" className="mt-1.5 text-sm text-coral-700">{err.message}</p>}
        </div>
      </div>

      {/* Spam protection: hidden honeypot + time-to-submit check */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 font-semibold text-white transition hover:bg-brand disabled:opacity-60 sm:w-auto"
      >
        {pending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  defaultValue,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  defaultValue?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
        {required && " *"}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className="mt-2 block w-full rounded-xl border border-line bg-sand px-4 py-3 transition outline-none focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10 aria-invalid:border-coral"
      />
      {error && <p id={`${name}-error`} className="mt-1.5 text-sm text-coral-700">{error}</p>}
    </div>
  );
}
