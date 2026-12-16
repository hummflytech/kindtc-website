"use server";

import { z } from "zod";
import { site } from "@/lib/site";
import { INTERESTS } from "./interests";


const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.email("Please enter a valid email address.").max(200),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  interest: z.enum(INTERESTS, "Choose what you're interested in."),
  subject: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters).").max(5000),
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<keyof z.infer<typeof schema>, string>>;
  values?: Record<string, string>;
};

const MIN_FILL_MS = 3000;

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const raw = Object.fromEntries(
    ["name", "email", "phone", "company", "interest", "subject", "message"].map((k) => [k, String(formData.get(k) ?? "")]),
  );

  // Spam checks: honeypot field must stay empty, and humans take more than a few seconds.
  const honeypot = String(formData.get("website") ?? "");
  const startedAt = Number(formData.get("started_at") ?? 0);
  if (honeypot || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "success", message: "Thanks! Your message has been sent." };
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof z.infer<typeof schema>;
      errors[key] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", errors, values: raw };
  }

  const d = parsed.data;
  const lines = [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    d.phone && `Phone: ${d.phone}`,
    d.company && `Company: ${d.company}`,
    `Interest: ${d.interest}`,
    d.subject && `Subject: ${d.subject}`,
    "",
    d.message,
  ].filter((l) => l !== undefined && l !== "") as string[];

  try {
    await deliver({
      subject: `[Website] ${d.interest}${d.subject ? `: ${d.subject}` : ""} from ${d.name}`,
      text: lines.join("\n"),
      replyTo: d.email,
    });
  } catch (e) {
    console.error("contact form delivery failed", e);
    return {
      status: "error",
      message: `We couldn't send your message right now. Please email us at ${site.emails[0]} or call ${site.phones[0].display}.`,
      values: raw,
    };
  }

  return { status: "success", message: "Thank you! We've received your message and will get back to you shortly." };
}

/**
 * Sends the enquiry via Resend (https://resend.com) when RESEND_API_KEY is set.
 * Without a key (local development) the enquiry is logged to the server console.
 */
async function deliver(mail: { subject: string; text: string; replyTo: string }) {
  const key = process.env.RESEND_API_KEY;
  const to = (process.env.CONTACT_TO_EMAIL ?? site.emails[0]).split(",").map((s) => s.trim());
  const from = process.env.CONTACT_FROM_EMAIL ?? "Kind T&C Website <website@kindtc.com>";
  if (!key) {
    console.info("[contact] RESEND_API_KEY not set; enquiry logged instead of emailed:\n" + mail.text);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject: mail.subject, text: mail.text, reply_to: mail.replyTo }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
